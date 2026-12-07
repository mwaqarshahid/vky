import { rewrite } from "@vercel/functions";
import { createClient } from "@vercel/global-config";
import {
  SITE_COOKIE,
  SITE_VERSIONS,
  chooseSite,
  localizeSiteUrls,
  parseOffered,
  readSiteCookie,
  safeNextPath,
  switchPath,
} from "./src/version/chooseSite";

const PRODUCTION_ORIGIN = "https://waqarshahid.vercel.app";

// Visitor choice is the vky_site cookie, set by /switch?to=glass|classic.
// Which versions are offered is the Global Config key "offered"
// ("glass,classic", "glass", or "classic"). With no config, both are offered.
// GLASS_ORIGIN defaults to the production site.
// CLASSIC_ORIGIN is the feat/main-copy deployment URL.

export const config = {
  runtime: "nodejs",
};

function connectionString() {
  return process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG || "";
}

async function offeredVersions() {
  const connection = connectionString();
  if (!connection) return parseOffered(undefined);

  try {
    const value = await createClient(connection).get("offered");
    return parseOffered(value);
  } catch (error) {
    console.error("Site version config could not be read.", error);
    return parseOffered(undefined);
  }
}

function originFor(version) {
  const configured =
    version === "classic" ? process.env.CLASSIC_ORIGIN : process.env.GLASS_ORIGIN;
  const origin = (configured || (version === "glass" ? PRODUCTION_ORIGIN : "")).trim();
  return origin.replace(/\/$/, "");
}

function knownOrigins() {
  return [...new Set([originFor("glass"), originFor("classic"), PRODUCTION_ORIGIN].filter(Boolean))];
}

function siteCookie(value, secure) {
  const securePart = secure ? "; Secure" : "";
  return `${SITE_COOKIE}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${securePart}`;
}

function htmlResponse(status, title, message, bar) {
  const body = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head><body><p>${message}</p>${bar || ""}</body></html>`;
  return new Response(body, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function switcherMarkup(choice, offered, nextPath) {
  const links = offered
    .map((version) => {
      const current = version === choice;
      const style = current
        ? "background:#111;color:#fff;"
        : "background:transparent;color:#111;";
      return `<a href="${switchPath(version, nextPath)}" aria-current="${
        current ? "page" : "false"
      }" style="padding:4px 8px;border-radius:999px;text-decoration:none;${style}">${version}</a>`;
    })
    .join("");

  return `<div data-vky-switch style="position:fixed;z-index:2147483647;left:16px;bottom:16px;display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:999px;background:#fff;color:#111;font:600 13px/1 sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.28)">${links}</div>`;
}

function forwardHeaders(request) {
  const headers = new Headers(request.headers);
  headers.delete("host");
  const cookie = headers.get("cookie");
  if (!cookie) return headers;

  const kept = cookie
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith(`${SITE_COOKIE}=`));

  if (kept.length) headers.set("cookie", kept.join("; "));
  else headers.delete("cookie");
  return headers;
}

async function proxyDocument(request, target, choice, offered) {
  const pageUrl = new URL(request.url);
  const upstream = await fetch(target, {
    method: "GET",
    headers: forwardHeaders(request),
    redirect: "manual",
  });

  const headers = new Headers(upstream.headers);
  headers.delete("content-encoding");
  headers.delete("content-length");
  headers.set("cache-control", "private, no-store");
  headers.set("x-vky-site", choice);

  if (upstream.status >= 300 && upstream.status < 400) {
    const location = upstream.headers.get("location");
    if (location) {
      const redirected = new URL(location, target);
      if (redirected.host === target.host) {
        headers.set(
          "location",
          new URL(
            redirected.pathname + redirected.search + redirected.hash,
            pageUrl
          ).toString()
        );
      }
    }
    return new Response(null, { status: upstream.status, headers });
  }

  const type = upstream.headers.get("content-type") || "";
  if (!type.includes("text/html")) {
    return new Response(upstream.body, { status: upstream.status, headers });
  }

  let html = localizeSiteUrls(await upstream.text(), knownOrigins());
  if (offered.length > 1 && !html.includes("data-vky-switch")) {
    const bar = switcherMarkup(choice, offered, pageUrl.pathname + pageUrl.search);
    html = html.includes("</body>") ? html.replace("</body>", `${bar}</body>`) : `${html}${bar}`;
  }

  headers.set("content-type", "text/html; charset=utf-8");
  return new Response(html, { status: upstream.status, headers });
}

export default async function middleware(request) {
  const url = new URL(request.url);

  if (url.pathname === "/switch") {
    const offered = await offeredVersions();
    const to = url.searchParams.get("to");
    if (!SITE_VERSIONS.includes(to) || !offered.includes(to)) {
      const name = SITE_VERSIONS.includes(to) ? to : "That version";
      const current = chooseSite(readSiteCookie(request.headers.get("cookie")), offered);
      return htmlResponse(
        404,
        "Version unavailable",
        `${name} is not offered right now. Offered: ${offered.join(", ")}.`,
        switcherMarkup(current, offered, "/")
      );
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: safeNextPath(url.searchParams.get("next")),
        "Set-Cookie": siteCookie(to, url.protocol === "https:"),
        "Cache-Control": "no-store",
      },
    });
  }

  const offered = await offeredVersions();
  const choice = chooseSite(readSiteCookie(request.headers.get("cookie")), offered);

  if (url.pathname === "/version") {
    return Response.json(
      {
        choice,
        offered,
        origins: {
          glass: Boolean(originFor("glass")),
          classic: Boolean(originFor("classic")),
        },
      },
      { headers: { "cache-control": "no-store" } }
    );
  }

  const origin = originFor(choice);
  if (!origin) {
    return htmlResponse(
      503,
      "Version unavailable",
      "Classic is offered, and CLASSIC_ORIGIN is not set on this deployment.",
      switcherMarkup(choice, offered, url.pathname + url.search)
    );
  }

  const target = new URL(`${url.pathname}${url.search}`, origin);
  const acceptsHtml = (request.headers.get("accept") || "").includes("text/html");
  const isFile = /\.[a-z0-9]+$/i.test(url.pathname);

  if (request.method === "GET" && acceptsHtml && !isFile) {
    return proxyDocument(request, target, choice, offered);
  }

  const response = rewrite(target);
  response.headers.set("x-vky-site", choice);
  return response;
}

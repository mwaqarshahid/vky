export const SITE_VERSIONS = ["glass", "classic"];
export const SITE_COOKIE = "vky_site";

// No config, an empty value, or an unknown value offers both sites.
export function parseOffered(value) {
  const raw = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : null;

  if (!raw) return [...SITE_VERSIONS];

  const offered = [];
  raw.forEach((item) => {
    const name = String(item).trim();
    if (SITE_VERSIONS.includes(name) && !offered.includes(name)) {
      offered.push(name);
    }
  });

  return offered.length ? offered : [...SITE_VERSIONS];
}

export function readSiteCookie(cookieHeader) {
  if (!cookieHeader) return null;

  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SITE_COOKIE}=`));

  if (!match) return null;
  const value = match.slice(SITE_COOKIE.length + 1);
  return SITE_VERSIONS.includes(value) ? value : null;
}

export function chooseSite(cookieValue, offered) {
  const allowed = offered.length ? offered : ["glass"];
  if (cookieValue && allowed.includes(cookieValue)) return cookieValue;
  return allowed[0];
}

export function safeNextPath(nextPath) {
  if (
    typeof nextPath !== "string" ||
    !nextPath.startsWith("/") ||
    nextPath.startsWith("//")
  ) {
    return "/";
  }
  return nextPath;
}

export function switchPath(version, nextPath) {
  return `/switch?to=${version}&next=${encodeURIComponent(safeNextPath(nextPath))}`;
}

// Built pages point asset URLs at a fixed host. Point them at this router
// so each version loads its own files.
export function localizeSiteUrls(html, origins) {
  let localized = html;
  origins.forEach((origin) => {
    const base = String(origin || "").replace(/\/$/, "");
    if (!base) return;
    localized = localized.split(base).join("");
  });
  return localized;
}

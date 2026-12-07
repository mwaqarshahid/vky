import {
  chooseSite,
  localizeSiteUrls,
  parseOffered,
  readSiteCookie,
  safeNextPath,
  switchPath,
} from "./chooseSite";

describe("site version switch", () => {
  it("offers both versions when no config is set", () => {
    expect(parseOffered(undefined)).toEqual(["glass", "classic"]);
    expect(parseOffered("")).toEqual(["glass", "classic"]);
    expect(parseOffered("nope")).toEqual(["glass", "classic"]);
  });

  it("reads a comma-separated or array config", () => {
    expect(parseOffered("glass")).toEqual(["glass"]);
    expect(parseOffered(" classic , glass ")).toEqual(["classic", "glass"]);
    expect(parseOffered(["classic"])).toEqual(["classic"]);
  });

  it("keeps a visitor on the version they chose when it is still offered", () => {
    expect(chooseSite("classic", ["glass", "classic"])).toBe("classic");
    expect(chooseSite("classic", ["glass"])).toBe("glass");
    expect(chooseSite(null, ["classic", "glass"])).toBe("classic");
  });

  it("reads only the site cookie", () => {
    expect(readSiteCookie("theme=dark; vky_site=classic")).toBe("classic");
    expect(readSiteCookie("vky_site=nope")).toBeNull();
    expect(readSiteCookie(null)).toBeNull();
  });

  it("keeps the return path on this site", () => {
    expect(safeNextPath("/projects?id=1")).toBe("/projects?id=1");
    expect(safeNextPath("https://evil.example")).toBe("/");
    expect(safeNextPath("//evil.example")).toBe("/");
    expect(switchPath("glass", "/about")).toBe(
      "/switch?to=glass&next=%2Fabout"
    );
  });

  it("points built asset urls at this site", () => {
    const html =
      '<script src="https://waqarshahid.vercel.app/static/js/main.js"></script>';
    expect(
      localizeSiteUrls(html, ["https://waqarshahid.vercel.app"])
    ).toBe('<script src="/static/js/main.js"></script>');
  });
});

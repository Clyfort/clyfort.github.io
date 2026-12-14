const fs = require("node:fs");
const path = require("node:path");

const siteRoot = path.resolve(__dirname, "..");
const repositoryRoot = path.resolve(siteRoot, "..");
const sourceRoot = path.join(siteRoot, "source");

for (const name of ["images", "downloads", "editor", "fonts", "fontawesome", "webfonts"]) {
  const from = path.join(repositoryRoot, name);
  const to = path.join(sourceRoot, name);
  if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true, force: true });
}

const themeSource = path.join(siteRoot, "node_modules", "hexo-theme-redefine");
const themeTarget = path.join(siteRoot, "themes", "redefine");
if (!fs.existsSync(themeSource)) {
  throw new Error("hexo-theme-redefine is missing; install dependencies before building.");
}
// The theme's optional online version check may keep Node alive after Hexo
// finishes generating the site. GitHub Pages builds only need the local theme.
const welcome = path.join(themeSource, "scripts", "events", "welcome.js");
fs.cpSync(themeSource, themeTarget, {
  recursive: true,
  force: true,
  filter: (file) => process.env.GITHUB_ACTIONS !== "true" || file !== welcome,
});

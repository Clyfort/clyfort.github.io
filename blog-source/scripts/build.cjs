// Hexo also imports files in scripts/ as plugins during init.
if (require.main !== module) return;

const path = require("node:path");

const siteRoot = path.resolve(__dirname, "..");
process.chdir(siteRoot);

const Hexo = require("hexo");
const site = new Hexo(siteRoot, { config: path.join(siteRoot, "_config.yml") });

async function build() {
  site.env.init = true;
  await site.init();
  // Hexo's index and archive generators skip both routes when there are no posts.
  site.extend.generator.register("empty-blog", ({ posts }) => {
    if (posts.length) return [];
    const empty = '<div class="archive-container text-center">暂无文章</div>';
    site.theme.setView("pages/home/home-content.ejs", empty);
    site.theme.setView("pages/archive/archive.ejs", empty);
    const page = { posts, current: 1, total: 1 };
    return [
      { path: "index.html", layout: "index", data: { ...page, __index: true } },
      { path: "archives/index.html", layout: "archive", data: { ...page, archive: true } },
    ];
  });
  await site.call("clean");
  await site.call("generate");
  await site.exit();
}

build().catch(async (error) => {
  console.error(error);
  try {
    await site.exit(error);
  } finally {
    process.exitCode = 1;
  }
});

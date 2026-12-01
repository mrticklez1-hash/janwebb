export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addGlobalData("build", () => Date.now().toString(36));

  eleventyConfig.addCollection("projects", (api) =>
    api
      .getFilteredByGlob("src/projects/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => {
        const oa = a.data.order ?? 999;
        const ob = b.data.order ?? 999;
        if (oa !== ob) return oa - ob;
        return (b.data.year ?? 0) - (a.data.year ?? 0);
      })
  );

  eleventyConfig.addCollection("categories", (api) => {
    const seen = new Set();
    api.getFilteredByGlob("src/projects/*.md").forEach((p) => {
      if (!p.data.draft && p.data.category) seen.add(p.data.category);
    });
    return [...seen];
  });

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

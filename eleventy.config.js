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

  // Filter buttons: every tag in use except "Design" (it is on nearly everything).
  eleventyConfig.addCollection("categories", (api) => {
    const seen = new Set();
    api.getFilteredByGlob("src/projects/*.md").forEach((p) => {
      if (p.data.draft) return;
      (p.data.tags || []).forEach((t) => { if (t !== "Design") seen.add(t); });
    });
    const pref = ["Print", "Artwork", "Branding", "Packaging", "Digital", "Email"];
    return [...seen].sort((x, y) => {
      const ix = pref.indexOf(x), iy = pref.indexOf(y);
      return (ix < 0 ? 99 : ix) - (iy < 0 ? 99 : iy) || x.localeCompare(y);
    });
  });

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

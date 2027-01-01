export default function (eleventyConfig) {
  eleventyConfig.addLayoutAlias("base.njk", "layouts/base.njk");
  eleventyConfig.addLayoutAlias("page.njk", "layouts/page.njk");
  eleventyConfig.addLayoutAlias("article.njk", "layouts/article.njk");

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  eleventyConfig.addWatchTarget("src/assets");
  eleventyConfig.addWatchTarget("src/favicon.ico");

  eleventyConfig.addFilter("isoDate", (value) => {
    const date = value instanceof Date ? value : new Date(value);
    return date.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter("longDate", (value) => {
    const date = value instanceof Date ? value : new Date(value);
    return new Intl.DateTimeFormat("en-CA", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  });

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value ?? ""));

  eleventyConfig.addFilter("startsWith", (value, prefix) =>
    String(value || "").startsWith(prefix)
  );

  eleventyConfig.addCollection("guides", (collectionApi) => {
    return collectionApi.getFilteredByTag("guide").sort((a, b) => {
      return (a.data.order || 0) - (b.data.order || 0);
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}

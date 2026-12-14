export default {
  layout: "article.njk",
  tags: ["guide"],
  eleventyComputed: {
    permalink: (data) => `/guides/${data.page.fileSlug}/`,
  },
};

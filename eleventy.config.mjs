export default function(eleventyConfig) {
  for (const path of ["assets",".nojekyll","robots.txt","sitemap.xml","feed.xml"]) {
    eleventyConfig.addPassthroughCopy({["src/"+path]:path});
  }
  return {dir:{input:"src",output:"_site",includes:"_includes"},templateFormats:["njk"]};
}

import { navigation } from "@/data/site";
import { legal } from "@/data/legal";

export default function sitemap() {
  const paths = new Set(["/", "/get-a-quote", ...Object.values(legal).map(item => item.href)]);
  for (const item of navigation.items) {
    paths.add(item.href);
    if ("links" in item) for (const [, href] of item.links) paths.add(href);
  }
  return Array.from(paths, path => ({ url: "https://www.sipnshow.com" + path }));
}

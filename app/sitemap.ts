import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { staticPageDates } from "@/lib/lastmod";
import { landingPages } from "@/lib/landing-pages";
import { sectorPagePath, sectorPages } from "@/lib/sector-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    // Landing pages only join the sitemap once their copy is signed off.
    ...landingPages
      .filter((page) => page.indexable)
      .map((page) => `/services/web-development/${page.slug}`),
    ...sectorPages.filter((page) => page.indexable).map(sectorPagePath),
    // The pub website study is under press embargo until 9am, 25 Jan 2027.
    ...(Date.now() >= Date.parse("2027-01-25T09:00:00Z") ? ["/pub-website-study"] : []),
    "/about",
    "/work",
    ...projects.map((project) => `/work/${project.slug}`),
    "/blog",
    "/contact",
    "/privacy",
  ];

  const pages = staticPaths.map((path) => {
    const date = staticPageDates[path];
    return {
      url: `${siteUrl}${path}`,
      ...(date && { lastModified: new Date(date) }),
    };
  });

  const posts = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
  }));

  return [...pages, ...posts];
}

import { MetadataRoute } from "next";
import { getNewsArticles, getEvents, getPrograms, getLeadershipProfiles } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://misti.kogistate.gov.ng";

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/about/mandate",
    "/about/vision-mission",
    "/about/structure",
    "/leadership",
    "/innovation-hub",
    "/innovation-hub/programs",
    "/innovation-hub/grants",
    "/innovation-hub/startups",
    "/science-research",
    "/science-research/partnerships",
    "/science-research/publications",
    "/digital-services",
    "/news",
    "/press-releases",
    "/events",
    "/resources",
    "/gallery",
    "/contact",
    "/search",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic routes
  try {
    const [news, events, programs, profiles] = await Promise.all([
      getNewsArticles(),
      getEvents(),
      getPrograms(),
      getLeadershipProfiles(),
    ]);

    const newsRoutes = news.map((item) => ({
      url: `${baseUrl}/news/${item.slug}`,
      lastModified: new Date(item.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    const eventRoutes = events.map((item) => ({
      url: `${baseUrl}/events/${item.slug}`,
      lastModified: new Date(item.startDate),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    const programRoutes = programs.map((item) => ({
      url: `${baseUrl}/innovation-hub/programs/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    const leadershipRoutes = profiles.map((item) => ({
      url: `${baseUrl}/leadership/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

    return [...staticRoutes, ...newsRoutes, ...eventRoutes, ...programRoutes, ...leadershipRoutes];
  } catch (error) {
    return staticRoutes;
  }
}

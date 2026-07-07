import {
  MOCK_NEWS,
  MOCK_EVENTS,
  MOCK_PROGRAMS,
  MOCK_RESOURCES,
  MOCK_LEADERSHIP,
} from "./mockData";
import { NewsArticle, Event, Program, DocumentResource, LeadershipProfile } from "./types";

// Asynchronous helper functions simulating API/CMS queries
export async function getNewsArticles(): Promise<NewsArticle[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_NEWS;
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_NEWS.find((item) => item.slug === slug);
}

export async function getEvents(): Promise<Event[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_EVENTS;
}

export async function getEventBySlug(slug: string): Promise<Event | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_EVENTS.find((item) => item.slug === slug);
}

export async function getPrograms(): Promise<Program[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_PROGRAMS;
}

export async function getProgramBySlug(slug: string): Promise<Program | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_PROGRAMS.find((item) => item.slug === slug);
}

export async function getDocumentResources(): Promise<DocumentResource[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_RESOURCES;
}

export async function getLeadershipProfiles(): Promise<LeadershipProfile[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_LEADERSHIP.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function getLeadershipProfileBySlug(slug: string): Promise<LeadershipProfile | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return MOCK_LEADERSHIP.find((item) => item.slug === slug);
}

// Intent routing database helper for natural language queries
export interface SearchResult {
  title: string;
  description: string;
  route: string;
  type: "page" | "news" | "event" | "program" | "document";
}

export async function searchContent(query: string): Promise<SearchResult[]> {
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  // 1. Natural Language Intent Matches
  if (
    q.includes("funding") ||
    q.includes("grant") ||
    q.includes("money") ||
    q.includes("invest")
  ) {
    results.push({
      title: "Innovation Hub Grants & Funding",
      description: "Find active funding opportunities, start-up incentives, and application forms.",
      route: "/innovation-hub/grants",
      type: "page",
    });
  }

  if (q.includes("startup") || q.includes("incubate") || q.includes("business")) {
    results.push({
      title: "Startup Incubator Directory",
      description: "Explore tech incubators and support programs across Kogi State.",
      route: "/innovation-hub/startups",
      type: "page",
    });
  }

  if (q.includes("space") || q.includes("nasrda") || q.includes("satellite")) {
    results.push({
      title: "NASRDA Research Collaboration",
      description: "Learn about the partnership on space science and satellite imagery with NASRDA.",
      route: "/science-research/partnerships",
      type: "page",
    });
  }

  if (
    q.includes("literacy") ||
    q.includes("code") ||
    q.includes("school") ||
    q.includes("university")
  ) {
    results.push({
      title: "Digital Services & E-Learning",
      description: "Apply for youth digital bootcamps and view digital services.",
      route: "/digital-services",
      type: "page",
    });
  }

  if (q.includes("budget") || q.includes("policy") || q.includes("document") || q.includes("report")) {
    results.push({
      title: "Official Document Library",
      description: "Download strategic plans, policy outlines, and budget disclosures.",
      route: "/resources",
      type: "page",
    });
  }

  // 2. Keyword Matches against Mock Data
  MOCK_NEWS.forEach((n) => {
    if (n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)) {
      results.push({
        title: n.title,
        description: n.summary,
        route: `/news/${n.slug}`,
        type: "news",
      });
    }
  });

  MOCK_EVENTS.forEach((e) => {
    if (e.title.toLowerCase().includes(q) || (e.description?.toLowerCase().includes(q) ?? false)) {
      results.push({
        title: e.title,
        description: e.description ?? e.location,
        route: `/events/${e.slug}`,
        type: "event",
      });
    }
  });

  MOCK_PROGRAMS.forEach((p) => {
    if (p.title.toLowerCase().includes(q) || p.overview.toLowerCase().includes(q)) {
      results.push({
        title: p.title,
        description: p.overview,
        route: `/innovation-hub/programs/${p.slug}`,
        type: "program",
      });
    }
  });

  MOCK_RESOURCES.forEach((r) => {
    if (r.title.toLowerCase().includes(q) || (r.description?.toLowerCase().includes(q) ?? false)) {
      results.push({
        title: r.title,
        description: r.description ?? r.title,
        route: `/resources`, // redirects to main resources library
        type: "document",
      });
    }
  });

  return results;
}

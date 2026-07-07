export type ApprovalStatus = "draft" | "pending_approval" | "published";

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body?: string;
  content?: string;
  featuredImage?: string;
  gallery?: string[];
  category: string;
  tags?: string[];
  author?: string;
  publishedAt: string;
  status?: ApprovalStatus;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description?: string;
  startDate: string;
  endDate?: string;
  location: string;
  featuredImage?: string;
  registrationUrl?: string;
  category?: string;
  status: "upcoming" | "ongoing" | "past";
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  overview: string;
  objectives?: string;
  eligibility?: string;
  benefits?: string;
  applicationUrl?: string;
  documents?: { title: string; url: string }[];
  featuredImage?: string;
  category?: string;
  status: "active" | "open" | "closed" | "archived";
}

export interface DocumentResource {
  id: string;
  title: string;
  slug?: string;
  description?: string;
  fileUrl?: string;
  fileSize?: string;
  type?: string;
  category?: "policy" | "report" | "budget" | "form" | "framework" | "guidelines";
  publishedAt?: string;
  featured?: boolean;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  slug?: string;
  position: string;
  bio?: string;
  photo?: string;
  email?: string;
  phone?: string;
  tier?: "political" | "senior-management" | "directorate";
  socialLinks?: { linkedin?: string; twitter?: string };
  order?: number;
}

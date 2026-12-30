import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { trainingServices } from "@/data/services";
import { trainingProgrammes } from "@/data/programmes";
import { exerciseCategories } from "@/data/exercises";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/training",
    "/exercises",
    "/trainers",
    "/pricing",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = trainingServices.map((s) => ({
    url: `${baseUrl}/training/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const programmeRoutes = trainingProgrammes.map((p) => ({
    url: `${baseUrl}/training/programmes/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const exerciseRoutes = exerciseCategories.map((c) => ({
    url: `${baseUrl}/exercises/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...programmeRoutes, ...exerciseRoutes];
}

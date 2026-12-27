import type { MetadataRoute } from "next";

import { abs, SITE_URL } from "~/lib/site";

const PRIVATE = ["/admin", "/api/", "/dashboard", "/review", "/exam/", "/login", "/register"];

/** Search engines and AI assistants may read every public page; account pages stay private. */
export default function robots(): MetadataRoute.Robots {
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: PRIVATE }, ...ai.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE }))],
    sitemap: abs("/sitemap.xml"),
    host: SITE_URL,
  };
}

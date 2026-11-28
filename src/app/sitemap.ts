import type { MetadataRoute } from "next";

/**
 * BATCH-05 (SEO-002): single-route instrument, so the sitemap is a fixed list.
 * Mirrors the `metadataBase` declared in `src/app/layout.tsx`.
 */
const ORIGIN = "https://web-audio-step-sequencer.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${ORIGIN}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

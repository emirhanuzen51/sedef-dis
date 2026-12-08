import type { MetadataRoute } from "next";
import { treatments } from "@/lib/treatments";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = site.site;
  return [...["", "/iletisim", "/kvkk"].map((p) => ({ url: `${b}${p}` })), ...treatments.map((t) => ({ url: `${b}/tedaviler/${t.slug}` }))];
}

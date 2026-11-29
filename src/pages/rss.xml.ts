import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import opportunities from "../data/opportunities";

/** Feed of published opportunities, for partners and newsletters to subscribe to. */
export const GET: APIRoute = ({ site }) =>
  rss({
    title: "Akademix · Mundësi akademike",
    description:
      "Master, PhD, praktika, financime dhe konferenca, me një person kontakti për secilën.",
    site: site!,
    customData: "<language>sq</language>",
    items: opportunities.map((opportunity) => ({
      title: opportunity.title,
      link: `/mundesi/${opportunity.id}/`,
      categories: [opportunity.category, ...opportunity.fields],
      description: [
        `${opportunity.category} · ${opportunity.location}`,
        `Afati: ${opportunity.date || "pa afat"}`,
        opportunity.description,
      ]
        .filter(Boolean)
        .join(" — "),
    })),
  });

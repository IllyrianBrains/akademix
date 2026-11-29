import type { APIRoute, GetStaticPaths } from "astro";
import opportunities, { type Opportunity } from "../../data/opportunities";
import { deadlineCalendar } from "../../data/ics";

export const getStaticPaths = (() =>
  opportunities
    .filter((opportunity) => opportunity.date)
    .map((opportunity) => ({
      params: { id: opportunity.id },
      props: { opportunity },
    }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { opportunity } = props as { opportunity: Opportunity };
  const pageUrl = new URL(`mundesi/${opportunity.id}/`, site).href;
  const body = deadlineCalendar({
    uid: `${opportunity.id}@${site?.hostname ?? "akademix"}`,
    date: opportunity.date,
    summary: `Afati: ${opportunity.title}`,
    description: [
      `${opportunity.category} · ${opportunity.location}`,
      opportunity.description,
      opportunity.url && `Thirrja zyrtare: ${opportunity.url}`,
      pageUrl,
    ]
      .filter(Boolean)
      .join("\n\n"),
    location: opportunity.location,
    url: pageUrl,
  });
  return new Response(body, {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
};

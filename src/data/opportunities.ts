import opportunitiesCsv from "./opportunities.csv?raw";
import { csvToObjects, splitList } from "./csv.js";

export type Opportunity = {
  id: string;
  title: string;
  fields: string[];
  date: string;
  location: string;
  category: string;
  description: string;
  person: {
    name: string;
    title: string;
    linkedinUrl: string;
  };
};

const opportunities: Opportunity[] = csvToObjects(opportunitiesCsv)
  .filter((row) => row.status === "published")
  .map((row) => ({
    id: row.id,
    title: row.title,
    fields: splitList(row.fields),
    date: row.date,
    location: row.location,
    category: row.category,
    description: row.description,
    person: {
      name: row.person_name,
      title: row.person_title,
      linkedinUrl: row.linkedin_url,
    },
  }))
  .sort((a, b) => a.date.localeCompare(b.date));

export default opportunities;

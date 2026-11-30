const countryAliases = new Map(Object.entries({
  albania: "Shqipëri",
  austria: "Austri",
  canada: "Kanada",
  france: "Francë",
  germany: "Gjermani",
  hungary: "Hungari",
  ireland: "Irlandë",
  italy: "Itali",
  kosova: "Kosovë",
  kosovo: "Kosovë",
  switzerland: "Zvicër",
  "mbreteri e bashkuar": "Mbretëri e Bashkuar",
  "mbreteria e bashkuar": "Mbretëri e Bashkuar",
  "united kingdom": "Mbretëri e Bashkuar",
  uk: "Mbretëri e Bashkuar",
  shba: "SHBA",
  usa: "SHBA",
  us: "SHBA",
  "united states": "SHBA",
  "united states of america": "SHBA",
  europe: "Evropë",
  online: "Online",
}));

export function canonicalCountry(value) {
  const label = value.trim();
  const key = label.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  return countryAliases.get(key) ?? label;
}

export function countryOf(location) {
  const parts = location.split(",").map((part) => part.trim()).filter(Boolean);
  return canonicalCountry(parts.at(-1) ?? "");
}

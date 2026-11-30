/** Profiles of people (or organisations) an opportunity is for, in display order. */
const names = {
  "Student bachelor": ["Bachelor", "Bachelor’s", "Bachelor's", "Bachelors"],
  "Student master": ["Master", "Master’s", "Master's", "Masters", "Masters application"],
  "Doktorant": ["Doktoraturë", "PhD", "PhD application"],
  "Pasdoktorant": ["Pasdoktoraturë", "Postdoc", "PostDoc application"],
  "Studiues me përvojë": [],
  "Startup dhe kompani": ["Startup support"],
  "Institucion": ["Institucione"],
  "Shoqata Akademike": ["Shoqatë akademike", "Komunitet", "Rrjet profesional", "Community", "Professional network"],
};

export const profiles = Object.keys(names);

const profileKey = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
const profileByName = new Map(
  Object.entries(names).flatMap(([profile, aliases]) =>
    [profile, ...aliases].map((name) => [profileKey(name), profile]),
  ),
);

/** The profile a name stands for, or "" when it is not a profile. */
export const profileOf = (name) => profileByName.get(profileKey(name)) ?? "";

/** Distinct known profiles among the names, in display order. */
export const profilesOf = (values) => {
  const found = new Set(values.map(profileOf));
  return profiles.filter((profile) => found.has(profile));
};

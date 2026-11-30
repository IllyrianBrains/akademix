const subjects = {
  "Shumëdisiplinore": ["Multidisciplinary"],
  "Shkencë, teknologji dhe inxhinieri": [
    "STEM", "Shkenca natyrore", "Inxhinieri", "Teknologji", "Astrofizikë",
    "Computer Science", "Data Science", "Earth Sciences", "Climate Science", "Physics",
  ],
  "Shëndetësi dhe shkenca biomjekësore": [
    "Shëndetësi", "Shkenca biomjekësore", "Health", "Biomedical Sciences",
  ],
  "Shkenca shoqërore, ekonomi dhe arsim": [
    "Shkenca shoqërore", "Shkenca politike", "Ekonomi", "Arsim", "Politika publike", "Qeverisje",
    "Zhvillim ndërkombëtar", "Qëndrueshmëri", "Social Sciences", "Political Science", "Economics",
    "Education", "Public Policy",
  ],
  "Arte dhe shkenca humane": ["Shkenca humane", "Dizajn", "Arts", "Humanities", "Design"],
  "Sipërmarrje dhe inovacion": ["Entrepreneurship", "Innovation", "Startup", "Spin-off"],
  "Të tjera": [],
};

export const fieldGroups = Object.keys(subjects);

const fieldKey = (name) => name.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
const groupByField = new Map(
  Object.entries(subjects).flatMap(([group, names]) =>
    [group, ...names].map((name) => [fieldKey(name), group]),
  ),
);

export const groupForField = (name) => groupByField.get(fieldKey(name)) ?? "Të tjera";

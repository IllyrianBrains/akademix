/**
 * Curated academic-skills resources (courses, books, guides) for /trajnime/.
 * Unlike opportunities, these are edited by hand here, not synced from the sheet.
 * Last checked: 2026-11-29. Re-check links and pricing every few months.
 */

export type TrainingTopic =
  | "thesis"
  | "applications"
  | "networking"
  | "presenting"
  | "ai"
  | "research-skills"
  | "research-innovation";

export type TrainingFormat = "course" | "book" | "guide";

/** free: everything free; partial: free to audit/sample, certificate or full access paid; paid. */
export type TrainingCost = "free" | "partial" | "paid";

export type Training = {
  id: string;
  title: string;
  provider: string;
  topic: TrainingTopic;
  format: TrainingFormat;
  cost: TrainingCost;
  /** Short Albanian description of what it teaches. */
  description: string;
  url: string;
  /** Short step-by-step walkthrough of what it covers (Albanian). */
  walkthrough: string[];
  /** e.g. "≈ 25 orë", "256 faqe". */
  effort?: string;
};

export const topics: {
  id: TrainingTopic;
  label: string;
  /** Short label for badges and the filter. */
  short: string;
  /** Reuses the opportunity-card colour styles (see opportunities.css). */
  style: string;
  intro: string;
}[] = [
  {
    id: "thesis",
    short: "Teza dhe shkrimi",
    style: "masters",
    label: "Shkrimi i tezës dhe shkrimi akademik",
    intro: "Si ta planifikosh, strukturosh dhe shkruash tezën ose artikullin.",
  },
  {
    id: "applications",
    short: "Aplikime dhe financime",
    style: "phd",
    label: "Aplikime, propozime dhe financime",
    intro: "Propozimi i kërkimit për PhD, granti dhe rruga drejt një pozicioni.",
  },
  {
    id: "networking",
    short: "Rrjetëzim dhe karrierë",
    style: "internship",
    label: "Rrjetëzimi dhe karriera",
    intro: "Si të gjesh mentorë, të ndërtosh kontakte dhe profilin si studiues.",
  },
  {
    id: "presenting",
    short: "Prezantimi",
    style: "conference",
    label: "Prezantimi i kërkimit",
    intro: "Si të mbash një prezantim të qartë për kërkimin tënd.",
  },
  {
    id: "ai",
    short: "Inteligjenca artificiale",
    style: "postdoc",
    label: "Inteligjenca artificiale në studime dhe kërkim",
    intro: "Çfarë është AI, si ta përdorësh me përgjegjësi dhe ku janë kufijtë.",
  },
  {
    id: "research-skills",
    short: "Aftësi kërkimore",
    style: "collaboration",
    label: "Aftësi kërkimore dhe të mësuarit",
    intro: "Menaxhimi i të dhënave, rishikimi i literaturës dhe të mësuarit efektiv.",
  },
  {
    id: "research-innovation",
    short: "Inovacion nga kërkimi",
    style: "collaboration",
    label: "Nga kërkimi te zbatimi",
    intro: "Si të deklarosh një shpikje, të testosh kërkesën dhe të vlerësosh licencimin ose krijimin e një kompanie nga kërkimi universitar.",
  },
];

export const formatLabels: Record<TrainingFormat, string> = {
  course: "Kurs online",
  book: "Libër",
  guide: "Udhëzues",
};

export const costLabels: Record<TrainingCost, string> = {
  free: "Falas",
  partial: "Falas pjesërisht",
  paid: "Me pagesë",
};

const trainings: Training[] = [
  // Thesis & academic writing
  {
    id: "writing-in-the-sciences",
    title: "Writing in the Sciences",
    provider: "Stanford University · Coursera",
    topic: "thesis",
    format: "course",
    cost: "partial",
    description:
      "Shkrim shkencor i qartë: nga fjalitë pa tepricë te struktura e metodave, rezultateve dhe diskutimit, recensimi dhe etika e publikimit.",
    walkthrough: [
      "Parimet e shkrimit të qartë: heq teprinë dhe përdor folje aktive.",
      "Fjalia, pikësimi dhe paragrafi; si organizohet procesi i shkrimit.",
      "Si shkruhen metodat, rezultatet, hyrja dhe diskutimi i një artikulli.",
      "Recensimi, etika e publikimit, artikujt rishikues dhe grantet.",
      "Si shkruan për publikun e gjerë.",
    ],
    url: "https://www.coursera.org/learn/sciwrite",
    effort: "8 njësi",
  },
  {
    id: "plan-and-write-your-research-project",
    title: "Plan and Write Your Research Project",
    provider: "Sage · Coursera",
    topic: "thesis",
    format: "course",
    cost: "partial",
    description:
      "Qëllimi, struktura dhe planifikimi i një projekti kërkimor përfundimtar ose teze, hap pas hapi.",
    walkthrough: [
      "Qëllimi, struktura dhe planifikimi i projektit ose tezës.",
      "Zgjedhja dhe ngushtimi i temës; pyetjet kërkimore dhe metodat.",
      "Menaxhimi i kohës gjatë projektit.",
      "Shkrimi i seksioneve kryesore.",
      "Abstrakti dhe kontrolli final para dorëzimit.",
    ],
    url: "https://www.coursera.org/learn/plan-and-write-your-research-project",
    effort: "8 module",
  },
  {
    id: "eco-how-to-write-a-thesis",
    title: "How to Write a Thesis",
    provider: "Umberto Eco · MIT Press",
    topic: "thesis",
    format: "book",
    cost: "paid",
    description:
      "Klasiku i Ecos për zgjedhjen e temës, kërkimin në bibliotekë dhe shkrimin e tezës, i shkruar me humor. Linku çon te një fragment falas.",
    walkthrough: [
      "Çfarë është teza dhe pse ia vlen ta shkruash mirë.",
      "Zgjedhja e temës: e ngushtë, e realizueshme dhe me burime të arritshme.",
      "Kërkimi i burimeve dhe puna në bibliotekë.",
      "Plani i punës dhe skedat e shënimeve.",
      "Shkrimi, citimet dhe redaktimi final.",
    ],
    url: "https://thereader.mitpress.mit.edu/umberto-eco-how-to-write-a-thesis",
    effort: "256 faqe",
  },
  {
    id: "craft-of-research",
    title: "The Craft of Research (bot. 5)",
    provider: "Booth, Colomb, Williams et al. · University of Chicago Press",
    topic: "thesis",
    format: "book",
    cost: "paid",
    description:
      "Si të shndërrosh një temë në pyetje kërkimore, të ndërtosh argumentin dhe ta shkruash për lexuesin.",
    walkthrough: [
      "Kërkuesi dhe lexuesi: për kë shkruan dhe pse.",
      "Nga tema te pyetja dhe problemi kërkimor.",
      "Gjetja, vlerësimi dhe përdorimi i burimeve.",
      "Ndërtimi i argumentit: pretendimi, arsyet, evidenca dhe kundërargumentet.",
      "Shkrimi, rishikimi dhe etika e kërkimit.",
    ],
    url: "https://en.wikipedia.org/wiki/The_Craft_of_Research",
  },
  {
    id: "journal-article-twelve-weeks",
    title: "Writing Your Journal Article in Twelve Weeks",
    provider: "Wendy Laura Belcher · University of Chicago Press",
    topic: "thesis",
    format: "book",
    cost: "paid",
    description:
      "Libër pune me plan 12-javor për ta kthyer një kapitull ose punim në artikull për revistë: argumenti, zgjedhja e revistës, redaktimi.",
    walkthrough: [
      "Javët 1–2: plani i shkrimit dhe zgjedhja e tekstit që do kthesh në artikull.",
      "Javët 3–4: qartësimi i argumentit dhe zgjedhja e revistës.",
      "Javët 5–8: literatura, rëndësia e kontributit dhe evidenca.",
      "Javët 9–11: struktura, hyrja, përfundimi dhe redaktimi i fjalive.",
      "Java 12: dërgimi i artikullit në revistë.",
    ],
    url: "https://www.press.uchicago.edu/ucp/books/book/chicago/W/bo26985005.html",
    effort: "12 javë",
  },

  // Applications, proposals & funding
  {
    id: "leicester-phd-proposal",
    title: "Discovering Your PhD Potential: Writing a Research Proposal",
    provider: "University of Leicester · FutureLearn",
    topic: "applications",
    format: "course",
    cost: "free",
    description:
      "Për ata që përgatisin aplikimin për PhD: si ta zhvillosh idenë kërkimore dhe ta shkruash propozimin.",
    walkthrough: [
      "Çfarë pret një PhD prej teje dhe si shmangen problemet e zakonshme.",
      "Financimi: ku dhe për çfarë të aplikosh.",
      "Përcaktimi i problemit dhe shkrimi i pyetjes kërkimore.",
      "Qasjet kërkimore.",
      "Bashkimi i propozimit dhe hapat e ardhshëm.",
    ],
    url: "https://le.ac.uk/courses/mooc-preparing-a-phd-proposal",
    effort: "≈ 5 javë × 2 orë",
  },
  {
    id: "uio-phd-proposal",
    title: "How to Write a PhD Research Proposal",
    provider: "University of Oslo & Jimma University",
    topic: "applications",
    format: "course",
    cost: "free",
    description:
      "MOOC falas për pjesëmarrës kudo në botë: ideja kërkimore, objektivat, pyetjet kërkimore dhe rishikimi i literaturës.",
    walkthrough: [
      "Formulimi i deklaratës kërkimore dhe i objektivit.",
      "Pyetjet kërkimore dhe nënpyetjet.",
      "Rishikimi i literaturës.",
      "Dizajni i studimit dhe organizimi i projektit.",
    ],
    url: "https://med.uio.no/helsam/english/research/centres/global-health/news-and-events/news/2021/MOOC-how-to-write-a-phd-proposal.html",
  },
  {
    id: "nature-grant-writing",
    title: "Persuasive Grant Writing",
    provider: "Nature Masterclasses",
    topic: "applications",
    format: "course",
    cost: "partial",
    description:
      "Si të shkruash një aplikim bindës për financim. Mostra falas me llogari; kursi i plotë zakonisht ofrohet përmes institucionit.",
    walkthrough: [
      "Para se të nisësh: pse shumë aplikime nuk financohen dhe roli i çdo seksioni.",
      "Njih lexuesin: përshtate propozimin me kërkesat dhe objektivat e financuesit.",
      "Krijo narrativën: mjete rrëfimi që e bëjnë propozimin bindës.",
    ],
    url: "https://www.nature.com/masterclasses/persuasive-grant-writing/51990416",
  },
  {
    id: "professor-is-in",
    title: "The Professor Is In",
    provider: "Karen Kelsky · Penguin Random House",
    topic: "applications",
    format: "book",
    cost: "paid",
    description:
      "Udhëzues praktik për tregun akademik: CV, letrat e aplikimit, intervista, grantet dhe kalimi jashtë akademisë.",
    walkthrough: [
      "Si funksionon tregu akademik dhe çfarë kërkojnë komisionet.",
      "Ndërtimi i profilit: publikime, grante dhe mësimdhënie.",
      "Dokumentet e aplikimit: CV, letra dhe deklaratat.",
      "Intervista, prezantimi i punës (job talk) dhe negocimi.",
      "Rrugët jashtë akademisë.",
    ],
    url: "https://www.penguinrandomhouse.com/books/246147/the-professor-is-in-by-karen-kelsky-phd/",
  },

  // Networking & career
  {
    id: "build-your-research-community",
    title: "Build Your Research Community",
    provider: "MIT CAPD · Science Communication Lab",
    topic: "networking",
    format: "course",
    cost: "free",
    description:
      "Hapa konkretë për të ndërtuar një rrjet mentorësh dhe për t’i mbajtur këto marrëdhënie gjatë studimeve.",
    walkthrough: [
      "Zgjedhja e udhëheqësit dhe e grupit kërkimor.",
      "Komunikimi dhe pritshmëritë e qarta me mentorin.",
      "Pse të duhen disa mentorë: harta e rrjetit tënd të mentorimit.",
      "Plan mentorimi për kërkimin, karrierën dhe mirëqenien.",
      "Si t’u afrohesh mentorëve të rinj, përfshirë komisionin e tezës.",
    ],
    url: "https://sciencecommunicationlab.org/research-skills/science-mentorship/",
    effort: "5 module",
  },
  {
    id: "nature-networking",
    title: "Networking for Researchers",
    provider: "Nature Masterclasses",
    topic: "networking",
    format: "course",
    cost: "partial",
    description:
      "Si të krijosh kontakte në konferenca dhe online, dhe si t’i mbash ato të dobishme për karrierën.",
    walkthrough: [
      "Pse rrjetëzohesh: sfidat dhe mundësitë.",
      "Përgatitja: identiteti profesional dhe prania online.",
      "Krijimi i kontakteve të reja, në takime dhe online.",
      "Mbajtja dhe përdorimi i rrjetit me kalimin e kohës.",
    ],
    url: "https://www.nature.com/masterclasses/networking-for-researchers/52063386",
    effort: "≈ 8 orë",
  },
  {
    id: "glasgow-career-management",
    title: "Career Management for Early Career Academic Researchers",
    provider: "University of Glasgow · FutureLearn",
    topic: "networking",
    format: "course",
    cost: "partial",
    description:
      "Për doktorantë dhe postdoc: si ta planifikosh karrierën, brenda ose jashtë akademisë.",
    walkthrough: [
      "Java 1: çfarë ndikon në vendimet e tua për karrierën.",
      "Java 2: eksplorimi i opsioneve të karrierës.",
      "Java 3: karriera në arsimin e lartë.",
      "Java 4: kërkimi i punës dhe aplikimi.",
    ],
    url: "https://www.gla.ac.uk/study/free-online-courses/career-management-early-career-academic/",
  },
  {
    id: "orcid",
    title: "ORCID iD",
    provider: "ORCID",
    topic: "networking",
    format: "guide",
    cost: "free",
    description:
      "Identifikues falas që i lidh të gjitha publikimet e tua. Hapi i parë për një profil studiuesi, bashkë me Google Scholar.",
    walkthrough: [
      "Regjistrohu falas dhe merr ID-në tënde 16-shifrore.",
      "Plotëso profilin: arsimimi, punësimi dhe fushat.",
      "Shto publikimet automatikisht nga Crossref, Scopus ose DataCite.",
      "Vendose ORCID-in në CV, në aplikime dhe kur dorëzon artikuj; krijo edhe profilin në Google Scholar.",
    ],
    url: "https://orcid.org/register",
  },

  // Presenting
  {
    id: "share-your-research",
    title: "Share Your Research: How to Give a Good Talk",
    provider: "Science Communication Lab (ish-iBiology)",
    topic: "presenting",
    format: "course",
    cost: "free",
    description:
      "Kurs falas që të udhëheq në ndërtimin dhe mbajtjen e një prezantimi kërkimor; në fund ke një plan të detajuar për prezantimin tënd.",
    walkthrough: [
      "Kornizimi i prezantimit: kush është publiku dhe cili është mesazhi kryesor.",
      "Zgjidh një prezantim real që do e ndërtosh gjatë kursit.",
      "Ndërto strukturën dhe rrëfimin e prezantimit.",
      "Në fund ke një plan të detajuar për prezantimin tënd.",
    ],
    url: "https://sciencecommunicationlab.org/research-skills/presentation-on-science/",
    effort: "5 javë",
  },

  // AI
  {
    id: "elements-of-ai",
    title: "Elements of AI",
    provider: "University of Helsinki & MinnaLearn",
    topic: "ai",
    format: "course",
    cost: "free",
    description:
      "Hyrje në AI pa matematikë apo programim: çfarë mund dhe çfarë nuk mund të bëjë. Në të gjitha gjuhët zyrtare të BE-së, me certifikatë falas.",
    walkthrough: [
      "Çfarë është AI dhe çfarë nuk është.",
      "Si zgjidh AI probleme: kërkimi dhe lojërat.",
      "AI në botën reale: probabiliteti dhe pasiguria.",
      "Mësimi automatik (machine learning).",
      "Rrjetet neurale.",
      "Ndikimi i AI në shoqëri.",
    ],
    url: "https://www.elementsofai.com/",
    effort: "≈ 25 orë",
  },
  {
    id: "genai-academic-integrity",
    title: "Generative AI for Students: Ethics & Academic Integrity",
    provider: "University of Glasgow · Coursera",
    topic: "ai",
    format: "course",
    cost: "partial",
    description:
      "Si ta përdorësh AI gjeneruese në studim dhe kërkim pa cenuar integritetin akademik.",
    walkthrough: [
      "Çfarë është AI dhe AI gjeneruese; shkrim-leximi digjital.",
      "AI në studim dhe kërkim: kostot njerëzore e mjedisore dhe paragjykimet në të dhëna.",
      "Integriteti akademik: autorësia, plagjiatura dhe konfidencialiteti i të dhënave.",
    ],
    url: "https://www.coursera.org/learn/generative-ai-for-students-ethics-and-academic-integrity",
  },
  {
    id: "unesco-genai-guidance",
    title: "Guidance for Generative AI in Education and Research",
    provider: "UNESCO",
    topic: "ai",
    format: "guide",
    cost: "free",
    description:
      "Udhëzimi global i UNESCO-s për rreziqet dhe përdorimin e përgjegjshëm të AI gjeneruese në arsim dhe kërkim. Akses i hapur.",
    walkthrough: [
      "Çfarë është AI gjeneruese dhe si funksionon.",
      "Debatet dhe rreziqet për arsimin dhe kërkimin.",
      "Rregullimi i përdorimit dhe korniza e politikave.",
      "Përdorimi krijues në mësimdhënie dhe kërkim.",
      "AI gjeneruese dhe e ardhmja e arsimit e kërkimit.",
    ],
    url: "https://unesdoc.unesco.org/ark:/48223/pf0000386693",
  },

  // Research skills & learning
  {
    id: "elsevier-researcher-academy",
    title: "Researcher Academy",
    provider: "Elsevier",
    topic: "research-skills",
    format: "course",
    cost: "free",
    description:
      "Module të shkurtra falas për rishikimin e literaturës, rishikimet sistematike, publikimin, recensimin dhe përdorimin e AI në kërkim.",
    walkthrough: [
      "Regjistrohu falas dhe zgjidh një kategori: përgatitja e kërkimit, shkrimi, publikimi, recensimi ose karriera.",
      "Rishikimi i literaturës dhe rishikimet sistematike.",
      "Zgjedhja e revistës dhe procesi i recensimit.",
      "Përdorimi i AI gjeneruese në kërkim dhe politikat e botuesve.",
    ],
    url: "https://researcheracademy.elsevier.com/",
    effort: "Module 10–60 min",
  },
  {
    id: "mantra-rdm",
    title: "MANTRA: Research Data Management Training",
    provider: "University of Edinburgh",
    topic: "research-skills",
    format: "course",
    cost: "free",
    description:
      "Si t’i menaxhosh, dokumentosh dhe ndash të dhënat kërkimore: plani i menaxhimit të të dhënave, metadatat dhe ruajtja.",
    walkthrough: [
      "Çfarë janë të dhënat kërkimore.",
      "Plani i menaxhimit të të dhënave.",
      "Organizimi, formatet dhe dokumentimi (metadatat).",
      "Ruajtja, siguria dhe mbrojtja e të dhënave.",
      "Ndarja, ruajtja afatgjatë dhe licencimi.",
    ],
    url: "https://mantra.ed.ac.uk/",
    effort: "8 njësi",
  },
  {
    id: "learning-how-to-learn",
    title: "Learning How to Learn",
    provider: "Deep Teaching Solutions · Coursera",
    topic: "research-skills",
    format: "course",
    cost: "partial",
    description:
      "Teknika të provuara për të mësuar lëndë të vështira: kujtesa, përqendrimi dhe si ta mposhtësh shtyrjen e punëve.",
    walkthrough: [
      "Dy mënyrat e të menduarit: e fokusuar dhe e shpërndarë.",
      "“Chunking”: si ndërtohen njohuritë copë pas cope.",
      "Shtyrja e punëve dhe kujtesa.",
      "Si mëson më mirë dhe si përgatitesh për provime.",
    ],
    url: "https://www.coursera.org/learn/learning-how-to-learn",
    effort: "≈ 2 javë",
  },
  {
    id: "mit-technology-transfer",
    title: "Technology Transfer Overview",
    provider: "MIT Technology Licensing Office",
    topic: "research-innovation",
    format: "guide",
    cost: "free",
    description: "Si vlerësohet një shpikje universitare, nga deklarimi deri te mbrojtja dhe licencimi.",
    walkthrough: [
      "Përshkruaj shpikjen, kontributet dhe burimet e financimit.",
      "Te zyra e transferimit të teknologjisë, pyet si ndikon publikimi në mundësitë për mbrojtje.",
      "Shqyrto nëse licencimi mund ta ndihmojë teknologjinë të përdoret më gjerësisht.",
    ],
    url: "https://tlo.mit.edu/understand-ip/technology-transfer-overview",
  },
  {
    id: "umd-icorps-customer-discovery",
    title: "I-Corps · Customer Discovery",
    provider: "University of Maryland",
    topic: "research-innovation",
    format: "guide",
    cost: "free",
    description: "Materiale praktike për të kuptuar se kush mund ta përdorë një rezultat kërkimor dhe çfarë problemi do t’i zgjidhte.",
    walkthrough: [
      "Përcakto përdoruesit e mundshëm dhe shkruaj çfarë supozon për nevojat e tyre.",
      "Përgatit pyetje të hapura për mënyrën si e zgjidhin problemin sot.",
      "Krahaso përgjigjet dhe vendos çfarë duhet testuar më tej.",
    ],
    url: "https://icorps.umd.edu/umd-i-corps-resources",
  },
  {
    id: "oxford-starting-a-spinout",
    title: "Starting a Spinout Company",
    provider: "Oxford University Innovation",
    topic: "research-innovation",
    format: "guide",
    cost: "free",
    description: "Udhëzues për krijimin e një kompanie nga kërkimi universitar, me shembuj nga Oksfordi.",
    walkthrough: [
      "Vlerëso nëse rezultati mund të zhvillohet nga një partner ekzistues ose nga një kompani e re.",
      "Qartëso të drejtat mbi teknologjinë dhe rolet e ekipit themelues.",
      "Shqyrto kushtet e licencimit dhe çfarë kërkojnë investitorët.",
    ],
    url: "https://innovation.ox.ac.uk/sites/default/files/2026-05/Starting-a-spinout-company-Dec-2025.pdf",
  },
];

export default trainings;

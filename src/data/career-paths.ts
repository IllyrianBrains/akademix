// Të dhënat e diagramit të karrierës, të verifikuara në burimet parësore më 30.11.2026.
// Dy faza lidhen vetëm kur faza e dytë ka si bazë pikërisht grupin që vazhdon nga e para.
export type BranchKind = 'academic' | 'private' | 'public' | 'other';

export interface CareerBranch {
  label: string;
  share: number;
  kind: BranchKind;
  /** Dega që është baza e fazës pasuese. */
  continues?: boolean;
}

export interface CareerStage {
  start: string;
  note: string;
  source: string;
  url: string;
  branches: CareerBranch[];
}

export interface CareerCountry {
  id: string;
  name: string;
  /** Kush matet dhe kur. */
  scope: string;
  stages: CareerStage[];
}

const percent = (part: number, whole: number) => (part / whole) * 100;

const sies = {
  source: 'MESR-SIES · IPDoc 2023 (Note Flash 2025-16)',
  url: 'https://ed562.u-paris.fr/wp-content/uploads/sites/7/2025/07/nf-sies-2025-16-37504.pdf',
};
const istat = {
  source: 'Istat · Dottori di ricerca 2025',
  url: 'https://www.istat.it/wp-content/uploads/2026/03/Dottori-di-ricerca-2025.pdf',
};
const ncses = {
  source: 'NSF · Survey of Earned Doctorates 2024',
  url: 'https://ncses.nsf.gov/pubs/nsf26315/report/postgraduation-trends',
};

export const careerCountries: CareerCountry[] = [
  {
    id: 'de',
    name: 'Gjermani',
    scope: 'Mbajtës të doktoraturës, 7 vjet pas diplomimit.',
    stages: [
      {
        start: 'Doktoraturë',
        note: 'Sistemi shkencor përfshin universitetet dhe institutet kërkimore. Raporti nuk jep kohortën ose madhësinë e grupit për këtë ndarje.',
        source: 'BuWiK 2025 · Seksioni B4',
        url: 'https://buwik.de/en/interactive-report/section-b/',
        branches: [
          { label: 'Sistemi shkencor', share: 24, kind: 'academic' },
          { label: 'Sektori privat', share: 48, kind: 'private' },
          { label: 'Spitale dhe ordinanca mjekësore', share: 24, kind: 'other' },
          { label: 'Institucione të tjera publike', share: 4, kind: 'public' },
        ],
      },
    ],
  },
  {
    id: 'it',
    name: 'Itali',
    scope: 'Të diplomuar në vitet 2019 dhe 2021, në vitin 2025 (4–6 vjet më pas).',
    stages: [
      {
        start: 'Doktoraturë',
        note: '7 807 intervista (48,2% e të diplomuarve), të ponderuara. Të punësuarit përfshijnë bursat e kërkimit dhe punën jashtë Italisë.',
        ...istat,
        branches: [
          { label: 'Në punë', share: 96.1, kind: 'other', continues: true },
          { label: 'Jo në punë', share: 3.9, kind: 'other' },
        ],
      },
      {
        start: 'Në punë',
        note: 'Figura 7. Universitetet (30,1%) dhe institutet (12,6% publike, 6,6% private) japin bashkë 49,3%. «Sektorë të tjerë» është pjesa plotësuese.',
        ...istat,
        branches: [
          { label: 'Universitete', share: 30.1, kind: 'academic' },
          { label: 'Institute kërkimore publike dhe private', share: 19.2, kind: 'academic' },
          { label: 'Industri', share: 10.1, kind: 'private' },
          { label: 'Arsim jouniversitar', share: 10.5, kind: 'public' },
          { label: 'Sektorë të tjerë', share: 30.1, kind: 'other' },
        ],
      },
    ],
  },
  {
    id: 'fr',
    name: 'Francë',
    scope: 'Të diplomuar në vitin 2020, në dhjetor 2023 (3 vjet më pas).',
    stages: [
      {
        start: 'Doktoraturë',
        note: 'Pjesa e të gjithë të diplomuarve që janë në punë. Pjesa tjetër përfshin të papunë dhe joaktivë. Ndër personat aktivë, shkalla e punësimit është 93,5%.',
        ...sies,
        branches: [
          { label: 'Në punë', share: 90.9, kind: 'other', continues: true },
          { label: 'Jo në punë', share: 9.1, kind: 'other' },
        ],
      },
      {
        start: 'Në punë',
        note: 'Ndër të punësuarit, përfshirë ata që punojnë jashtë Francës. Vlerat e burimit mblidhen në 99,9% për shkak të rrumbullakimit.',
        ...sies,
        branches: [
          { label: 'Sektori akademik', share: 47.8, kind: 'academic' },
          { label: 'Kërkim dhe zhvillim privat', share: 26.2, kind: 'private' },
          { label: 'Privat jashtë kërkimit dhe akademisë', share: 13.9, kind: 'other' },
          { label: 'Publik jashtë akademisë', share: 12, kind: 'public' },
        ],
      },
    ],
  },
  {
    id: 'uk',
    name: 'Mbretëri e Bashkuar',
    scope: 'Të diplomuar në vitin 2022/23 që punojnë në MB, 15 muaj më pas.',
    stages: [
      {
        start: 'Doktoraturë · në punë në MB',
        note: 'Nga të gjithë të diplomuarit, 91% punonin dhe më pak se 3% ishin të papunë. Kjo shifër nuk lidhet si fazë, sepse ndarja mat vetëm punën brenda MB-së. Anketa: 10 690 përgjigje (rreth 45% e kohortës).',
        source: 'Vitae · What do researchers do? 2026',
        url: 'https://vitae.ac.uk/wp-content/uploads/2026/06/Vitae-WDRD-2026-Policy-Brief.pdf',
        branches: [
          { label: 'Arsim i lartë', share: 41, kind: 'academic' },
          { label: 'Jashtë arsimit të lartë', share: 59, kind: 'other' },
        ],
      },
    ],
  },
  {
    id: 'nl',
    name: 'Holandë',
    scope: 'Doktorë nën 70 vjeç, me banim në Holandë dhe në punë, viti 2025.',
    stages: [
      {
        start: 'Doktoraturë · në punë',
        note: 'Doktoratura në universitetet holandeze që nga viti 1990/91. Akademia përfshin universitetet dhe qendrat mjekësore universitare. Për doktoraturat deri në 5 vjet më parë, pjesa akademike është 32,4%.',
        source: 'CBS · 86240ENG',
        url: 'https://www.cbs.nl/en-gb/figures/detail/86240ENG',
        branches: [
          { label: 'Universitete dhe qendra mjekësore universitare', share: 29.5, kind: 'academic' },
          { label: 'Jashtë akademisë', share: 70.5, kind: 'other' },
        ],
      },
    ],
  },
  {
    id: 'us',
    name: 'SHBA',
    scope: 'Të diplomuar në vitin 2024 me angazhim të konfirmuar në SHBA.',
    stages: [
      {
        start: 'Doktoraturë · angazhim i konfirmuar',
        note: '33 765 nga 58 131 të diplomuar. Matet në kohën e diplomimit, jo disa vjet më pas.',
        ...ncses,
        branches: [
          { label: 'Punësim', share: percent(20469, 33765), kind: 'other', continues: true },
          { label: 'Postdoktoraturë', share: percent(13296, 33765), kind: 'academic' },
        ],
      },
      {
        start: 'Punësim',
        note: '20 469 të diplomuar me angazhim pune jashtë postdoktoraturës.',
        ...ncses,
        branches: [
          { label: 'Sektori akademik', share: percent(8098, 20469), kind: 'academic' },
          { label: 'Biznes dhe industri', share: percent(8266, 20469), kind: 'private' },
          { label: 'Qeveri', share: percent(1552, 20469), kind: 'public' },
          { label: 'Jofitimprurëse, të tjera ose pa përgjigje', share: percent(2553, 20469), kind: 'other' },
        ],
      },
    ],
  },
];

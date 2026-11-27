export interface Mentor {
  id: string;
  name: string;
  initials: string;
  role: string;
  company?: string;
  location: string;
  city?: string;
  expertiseFields?: string[];
  specialties?: string[];
  fields: string[];
  languages: string[];
  bio: string;
  mentorDescription?: string;
  mentorExperience?: number;
  mentorTools?: string[];
  linkedin?: string;
  available: boolean;
  photo?: string;
  demo?: boolean;
}

// Profile demonstrimi, të shfaqura vetëm kur nuk ka mentorë të sinkronizuar.
const demoMentors: Mentor[] = [
  {
    id: 'arta-kelmendi',
    name: 'Arta Kelmendi · Shembull',
    initials: 'AK',
    role: 'Product Lead',
    company: 'Northstar Labs',
    location: 'Berlin, Gjermani',
    city: 'Berlin',
    expertiseFields: ['Produkt', 'Teknologji'],
    specialties: ['Karrierë'],
    fields: ['Produkt', 'Teknologji', 'Karrierë'],
    languages: ['Shqip', 'Anglisht', 'Gjermanisht'],
    bio: 'Ndihmon profesionistët të kalojnë në role produkti, të punojnë me ekipet teknike dhe të përgatiten për përgjegjësi drejtuese.',
    linkedin: 'https://www.linkedin.com/',
    available: true,
    demo: true,
  },
  {
    id: 'luan-berisha',
    name: 'Luan Berisha · Shembull',
    initials: 'LB',
    role: 'Engineering Manager',
    company: 'Atlas Systems',
    location: 'Zürich, Zvicër',
    city: 'Zürich',
    expertiseFields: ['Inxhinieri'],
    specialties: ['Udhëheqje', 'Intervista'],
    fields: ['Inxhinieri', 'Udhëheqje', 'Intervista'],
    languages: ['Shqip', 'Anglisht'],
    bio: 'Mbështet inxhinierët që duan të rriten në nivel senior, të përgatiten për intervista ose të kalojnë drejt menaxhimit të ekipeve.',
    linkedin: 'https://www.linkedin.com/',
    available: true,
    demo: true,
  },
];

// Mentorët vijnë nga fleta e anëtarëve (kolona "mentor"), sinkronizuar në build nga
// scripts/sync-mentors-sheet.mjs në src/data/mentors.json (i injoruar nga git).
// glob() në vend të import-it të drejtpërdrejtë, që build-i të mos ndalojë kur skedari mungon.
const synced = (Object.values(
  import.meta.glob('./mentors.json', { eager: true, import: 'default' }),
)[0] ?? []) as Mentor[];

// Renditur alfabetikisht sipas emrit (me rregullat e shqipes, p.sh. Ç pas C).
export const mentors: Mentor[] = [
  ...(synced.length > 0 ? synced : demoMentors),
].sort((a, b) => a.name.localeCompare(b.name, 'sq', { sensitivity: 'base' }));

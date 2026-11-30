// Koordinatat e qyteteve për hartën dhe rrjetin e kontakteve.
// Vendndodhjet e mundësive vijnë si tekst i lirë nga fleta, ndaj përdoren edhe
// pseudonime (p.sh. emrat në anglisht) për t'i lidhur me qytetin e duhur.
export interface CityCoordinates {
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export const cityCoordinates: CityCoordinates[] = [
  { city: 'Berlin', country: 'Gjermani', lat: 52.52, lng: 13.405 },
  { city: 'Bern', country: 'Zvicër', lat: 46.9481, lng: 7.4474 },
  { city: 'Budapest', country: 'Hungari', lat: 47.49835, lng: 19.04045 },
  { city: 'Düsseldorf', country: 'Gjermani', lat: 51.2277, lng: 6.7735 },
  { city: 'Frankfurt', country: 'Gjermani', lat: 50.1109, lng: 8.6821 },
  { city: 'Köln / Cologne', country: 'Gjermani', lat: 50.9375, lng: 6.9603 },
  { city: 'Lugano', country: 'Zvicër', lat: 46.0037, lng: 8.9511 },
  { city: 'Munich', country: 'Gjermani', lat: 48.1351, lng: 11.582 },
  { city: 'Nürnberg', country: 'Gjermani', lat: 49.4521, lng: 11.0767 },
  { city: 'Vienna', country: 'Austri', lat: 48.2082, lng: 16.3738 },
  { city: 'Meyrin', country: 'Zvicër', lat: 46.234, lng: 6.08 },
  { city: 'Zurich', country: 'Zvicër', lat: 47.3769, lng: 8.5417 },
  { city: 'Copenhagen', country: 'Danimarkë', lat: 55.6761, lng: 12.5683 },
  { city: 'Helsinki', country: 'Finlandë', lat: 60.1699, lng: 24.9384 },
  { city: 'Krakow', country: 'Poloni', lat: 50.0647, lng: 19.945 },
  { city: 'Stockholm', country: 'Suedi', lat: 59.3293, lng: 18.0686 },
  { city: 'Malmo', country: 'Suedi', lat: 55.605, lng: 13.0038 },
  { city: 'Oslo', country: 'Norvegji', lat: 59.9139, lng: 10.7522 },
  { city: 'Prague', country: 'Çeki', lat: 50.0755, lng: 14.4378 },
  { city: 'Amsterdam', country: 'Holandë', lat: 52.3676, lng: 4.9041 },
  { city: 'Brussels', country: 'Belgjikë', lat: 50.8503, lng: 4.3517 },
  { city: 'Dublin', country: 'Irlandë', lat: 53.3498, lng: -6.2603 },
  { city: 'Cambridge', country: 'Mbretëri e Bashkuar', lat: 52.2053, lng: 0.1218 },
  { city: 'Edinburgh', country: 'Mbretëri e Bashkuar', lat: 55.9533, lng: -3.1883 },
  { city: 'Oxford', country: 'Mbretëri e Bashkuar', lat: 51.752, lng: -1.2577 },
  {
    city: 'London',
    country: 'Mbretëri e Bashkuar',
    lat: 51.5072,
    lng: -0.1276,
  },
  { city: 'Luxembourg', country: 'Luksemburg', lat: 49.6116, lng: 6.1319 },
  { city: 'Madrid', country: 'Spanjë', lat: 40.4168, lng: -3.7038 },
  {
    city: 'Manchester',
    country: 'Mbretëri e Bashkuar',
    lat: 53.4808,
    lng: -2.2426,
  },
  { city: 'Paris', country: 'Francë', lat: 48.8566, lng: 2.3522 },
  {
    city: 'South England (Cheltenham)',
    country: 'Mbretëri e Bashkuar',
    lat: 51.8994,
    lng: -2.0783,
  },
  { city: 'Firenze', country: 'Itali', lat: 43.7696, lng: 11.2558 },
  { city: 'Genova', country: 'Itali', lat: 44.4056, lng: 8.9463 },
  { city: 'Malta', country: 'Maltë', lat: 35.8989, lng: 14.5146 },
  { city: 'Milano', country: 'Itali', lat: 45.4642, lng: 9.19 },
  { city: 'Parma', country: 'Itali', lat: 44.8015, lng: 10.3279 },
  { city: 'Padua', country: 'Itali', lat: 45.4064, lng: 11.8768 },
  { city: 'Roma', country: 'Itali', lat: 41.9028, lng: 12.4964 },
  { city: 'Prishtina', country: 'Kosovë', lat: 42.6629, lng: 21.1655 },
  { city: 'Tirana', country: 'Shqipëri', lat: 41.3275, lng: 19.8187 },
  { city: 'Trento', country: 'Itali', lat: 46.0748, lng: 11.1217 },
  { city: 'Boston', country: 'SHBA', lat: 42.3601, lng: -71.0589 },
  { city: 'Cambridge (Massachusetts)', country: 'SHBA', lat: 42.3736, lng: -71.1097 },
  { city: 'Berkeley', country: 'SHBA', lat: 37.8716, lng: -122.2727 },
  { city: 'Princeton', country: 'SHBA', lat: 40.3573, lng: -74.6672 },
  { city: 'Stanford', country: 'SHBA', lat: 37.4275, lng: -122.1697 },
  { city: 'Chicago', country: 'SHBA', lat: 41.8781, lng: -87.6298 },
  { city: 'Miami', country: 'SHBA', lat: 25.7617, lng: -80.1918 },
  { city: 'Minnesota', country: 'SHBA', lat: 46.7296, lng: -94.6859 },
  { city: 'New York', country: 'SHBA', lat: 40.7128, lng: -74.006 },
  { city: 'Philadelphia', country: 'SHBA', lat: 39.9526, lng: -75.1652 },
  { city: 'San Jose', country: 'SHBA', lat: 37.3382, lng: -121.8863 },
  { city: 'Tampa', country: 'SHBA', lat: 27.9506, lng: -82.4572 },
  { city: 'Washington', country: 'SHBA', lat: 38.9072, lng: -77.0369 },
  { city: 'Barcelona', country: 'Spanjë', lat: 41.3874, lng: 2.1686 },
  { city: 'Bologna', country: 'Itali', lat: 44.4949, lng: 11.3426 },
  { city: 'Torino', country: 'Itali', lat: 45.0703, lng: 7.6869 },
  { city: 'Pavia', country: 'Itali', lat: 45.1847, lng: 9.1582 },
  { city: 'Verona', country: 'Itali', lat: 45.4384, lng: 10.9916 },
  { city: 'Trieste', country: 'Itali', lat: 45.6495, lng: 13.7768 },
  { city: 'Perugia', country: 'Itali', lat: 43.1107, lng: 12.3908 },
  { city: 'Ancona', country: 'Itali', lat: 43.6158, lng: 13.5189 },
  { city: 'L\'Aquila', country: 'Itali', lat: 42.3498, lng: 13.3995 },
  { city: 'Teramo', country: 'Itali', lat: 42.6589, lng: 13.7039 },
  { city: 'Campobasso', country: 'Itali', lat: 41.5603, lng: 14.6627 },
  { city: 'Napoli', country: 'Itali', lat: 40.8518, lng: 14.2681 },
  { city: 'Bari', country: 'Itali', lat: 41.1171, lng: 16.8719 },
  { city: 'Potenza', country: 'Itali', lat: 40.6404, lng: 15.8056 },
  { city: 'Cosenza', country: 'Itali', lat: 39.2983, lng: 16.2537 },
  { city: 'Palermo', country: 'Itali', lat: 38.1157, lng: 13.3615 },
  { city: 'Catania', country: 'Itali', lat: 37.5079, lng: 15.083 },
  { city: 'Messina', country: 'Itali', lat: 38.1938, lng: 15.554 },
  { city: 'Cagliari', country: 'Itali', lat: 39.2238, lng: 9.1217 },
  { city: 'Sassari', country: 'Itali', lat: 40.7259, lng: 8.5557 },
  {
    city: 'Dubai',
    country: 'Emiratet e Bashkuara Arabe',
    lat: 25.2048,
    lng: 55.2708,
  },
  { city: 'Fort Lauderdale', country: 'SHBA', lat: 26.1224, lng: -80.1373 },
  { city: 'Freiburg', country: 'Gjermani', lat: 47.999, lng: 7.8421 },
  { city: 'Hamburg', country: 'Gjermani', lat: 53.5511, lng: 9.9937 },
  { city: 'New Jersey', country: 'SHBA', lat: 40.0583, lng: -74.4057 },
  { city: 'Shkup', country: 'Maqedonia e Veriut', lat: 41.9973, lng: 21.428 },
  { city: 'Toronto', country: 'Kanada', lat: 43.6532, lng: -79.3832 },
  { city: 'Montréal', country: 'Kanada', lat: 45.5019, lng: -73.5674 },
  { city: 'Stuttgart', country: 'Gjermani', lat: 48.7758, lng: 9.1829 },
];

const cityAliases: Record<string, string> = {
  florence: 'firenze',
  padova: 'padua',
  genoa: 'genova',
  milan: 'milano',
  rome: 'roma',
  nuremberg: 'nurnberg',
  munchen: 'munich',
  wien: 'vienna',
  cologne: 'koln',
  koeln: 'koln',
  'city of london': 'london',
  'greater london': 'london',
  'cambridge, massachusetts': 'cambridge (massachusetts)',
  'cambridge, ma': 'cambridge (massachusetts)',
  tirane: 'tirana',
  prishtine: 'prishtina',
  pristina: 'prishtina',
  skopje: 'shkup',
  cracow: 'krakow',
  praha: 'prague',
  bruxelles: 'brussels',
  'new york city': 'new york',
  nyc: 'new york',
};

const normalize = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

const cityByKey = new Map<string, CityCoordinates>();
for (const entry of cityCoordinates) {
  for (const part of entry.city.split('/')) {
    cityByKey.set(normalize(part), entry);
    const shortName = normalize(part.replace(/\(.*\)/, ''));
    if (!cityByKey.has(shortName)) cityByKey.set(shortName, entry);
  }
}

export function findCity(name?: string): CityCoordinates | undefined {
  if (!name) return undefined;
  const key = normalize(name);
  return cityByKey.get(cityAliases[key] ?? key);
}

/**
 * Canonical city name for a free-text location such as "Wien, Austria".
 * Shared by the map, the contact network and its catalogue filter so the same
 * city never appears under two names. Unknown cities keep their original text.
 */
export function cityName(location: string): string {
  const [raw = '', qualifier] = location.split(',').map((part) => part.trim());
  if (qualifier) {
    const qualifiedCity = findCity(`${raw}, ${qualifier}`);
    if (qualifiedCity) return qualifiedCity.city;
  }
  return findCity(raw)?.city ?? raw;
}

const menteeEmail = 'illyrianbrains@gmail.com';
const menteeCcEmail = 'ariona.jupi@outlook.com';

const menteeApplicationBody = (
  profile = '',
  mentor = '',
) => `Përshëndetje ekipi i Illyrian Brains,

Dëshiroj të aplikoj për mentorim.

INFORMACION PERSONAL
Emri dhe mbiemri:
Email:
Numri i telefonit (opsional):
Qyteti / shteti dhe zona kohore:
Gjuhët që flas:
LinkedIn (link i profilit):
Portfolio / website (opsional):

PROFILI IM
Profili (student, profesionist, drejtues): ${profile}
Fusha e studimit ose e punës:
Universiteti / organizata / kompania aktuale:
Niveli i studimeve ose vitet e përvojës profesionale:
Përmbledhje e shkurtër për veten (2–3 fjali):

MENTORIMI
${
  mentor
    ? `Mentori: ${mentor}
Pse mendoj se jam një përshtatje e mirë për mentorim me ${mentor}:
Çfarë dua të arrij përmes procesit të mentorimit:`
    : `Për çfarë dua ndihmë dhe çfarë synoj të arrij:
Mentori i preferuar (opsional):`
}
Sfidat kryesore me të cilat po përballem aktualisht:
Formati i preferuar (një takim / rreth 6 muaj / afatgjatë) dhe ditët e oraret kur jam i/e disponueshëm:

Informacion tjetër (opsional):

Faleminderit!`;

export const menteeApplicationLink = (profile = '', mentor = '') => {
  const subject = mentor
    ? `Aplikim si mentee · ${mentor}`
    : profile
      ? `Mentorimi ${profile}: Aplikim për mentorim`
      : 'Aplikim për Programin Global të Mentorimit';
  return `mailto:${menteeEmail}?cc=${encodeURIComponent(menteeCcEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(menteeApplicationBody(profile, mentor))}`;
};

const mentorApplicationBody = `Përshëndetje ekipi i Illyrian Brains,

Dëshiroj të aplikoj si mentor/e në Programin Global të Mentorimit.

INFORMACION PERSONAL DHE PROFESIONAL
Emri dhe mbiemri:
Email dhe numri i telefonit (telefoni opsional):
Qyteti, shteti dhe zona kohore:
Gjuhët që flas:
Pozicioni aktual dhe organizata / kompania:
LinkedIn (link i profilit):
Website / portfolio (opsional):

PËRVOJA DHE EKSPERTIZA
Fusha kryesore e ekspertizës dhe vitet e përvojës profesionale:
Specialitetet, aftësitë dhe industritë ose tregjet ku kam punuar:
Përmbledhje e shkurtër profesionale dhe arritjet më të rëndësishme:
Temat ku mund të ofroj mentorim (dhe temat që nuk mbuloj):

MENTORIMI
Pse dëshiroj të bëhem mentor/e dhe përvojë e mëparshme në mentorim (nëse ka):
Grupet që mund të mbështes: studentë / profesionistë të rinj / profesionistë në tranzicion / drejtues
Formati i preferuar: një takim / 6 muaj / afatgjatë
Sa persona mund të mentoroj njëkohësisht dhe sa shpesh mund të takohemi:
Ditët, oraret dhe mënyra e preferuar e komunikimit:

PROFILI PUBLIK
Biografia dhe fushat që dëshiroj të shfaqen në profil:
Foto profili (bashkëngjitur ose link):
A jam aktualisht i/e disponueshëm për kërkesa? Po / Jo
Lejoj Illyrian Brains të publikojë profilin tim në faqen e mentorëve: Po / Jo

Informacion tjetër që duhet të dini:

Faleminderit!`;

export const mentorApplicationLink = () => {
  const subject = 'Aplikim si mentor · Programi Global i Mentorimit';
  return `mailto:${menteeEmail}?cc=${encodeURIComponent(menteeCcEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mentorApplicationBody)}`;
};

const contributorApplicationBody = `Përshëndetje ekipi i Illyrian Brains,

Dëshiroj të kontribuoj në ekipin e Programit Global të Mentorimit.

INFORMACION PERSONAL
Emri dhe mbiemri:
Email dhe numri i telefonit (telefoni opsional):
Qyteti, shteti dhe zona kohore:
Gjuhët që flas:
LinkedIn (link i profilit):

KONTRIBUTI
Si dëshiroj të kontribuoj: koordinim / komunikim e rrjete sociale / dizajn / zhvillim web / organizim eventesh / tjetër
Aftësitë, përvoja që sjell dhe përvojë e mëparshme si vullnetar/e (nëse ka):
Pse dëshiroj të jem pjesë e ekipit:
Sa kohë mund të ofroj në muaj dhe kur jam i/e disponueshëm:

Informacion tjetër që duhet të dini:

Faleminderit!`;

export const contributorApplicationLink = () => {
  const subject = 'Aplikim si kontribues · Programi Global i Mentorimit';
  return `mailto:${menteeEmail}?cc=${encodeURIComponent(menteeCcEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(contributorApplicationBody)}`;
};

export const forms = {
  mentee: menteeApplicationLink(),
  mentor: mentorApplicationLink(),
  contributor: contributorApplicationLink(),
};

export const frequentlyAsked = [
  {
    group: 'Të përgjithshme',
    questions: [
      {
        title: 'Çfarë është Programi Global i Mentorimit?',
        text: 'Është programi i Illyrian Brains që lidh studentë dhe profesionistë shqiptarë me mentorë shqiptarë me përvojë, që jetojnë e punojnë në qytete të ndryshme të botës. Qëllimi është të marrësh drejtim, këndvështrim dhe kontakte për hapin tënd të radhës në studime ose karrierë.',
      },
      {
        title: 'Kush mund të aplikojë?',
        text: 'Studentë, profesionistë të rinj, profesionistë që duan të ndryshojnë drejtim dhe drejtues që kërkojnë një këndvështrim të jashtëm. Nuk ka kërkesë për moshë apo vend; e rëndësishme është të kesh një synim të qartë për atë që do të arrish.',
      },
      {
        title: 'A kushton pjesëmarrja?',
        text: 'Jo. Pjesëmarrja në program është falas. Mentorët dhe ekipi kontribuojnë vullnetarisht.',
      },
      {
        title: 'Në çfarë gjuhe zhvillohet mentorimi?',
        text: 'Kryesisht në shqip, por mund të zgjidhni çdo gjuhë që flisni të dy. Gjuhët e secilit mentor shfaqen në profilin e tij ose të saj.',
      },
      {
        title: 'Takimet bëhen online apo fizikisht?',
        text: 'Zakonisht online, pasi mentorët dhe mentees jetojnë në vende të ndryshme. Nëse jeni në të njëjtin qytet, mund të takoheni edhe fizikisht, sipas marrëveshjes mes jush.',
      },
      {
        title: 'Çfarë nuk është mentorimi?',
        text: 'Nuk është terapi, menaxhim performance, konsulencë e paguar apo garanci punësimi. Mentori ndan përvojën, pyet, udhëzon dhe të lidh me burime; vendimet dhe puna mbeten të tuat.',
      },
    ],
  },
  {
    group: 'Për mentees',
    questions: [
      {
        title: 'Si aplikoj për mentorim?',
        text: 'Kliko “Apliko si mentee” në krye të faqes ose “Apliko si mentee” në profilin e një mentori. Nëse aplikon te një mentor i caktuar, të kërkohet edhe pse je një përshtatje e mirë dhe çfarë do të arrish përmes mentorimit. Hapet një dritare me emailin e gatshëm dhe pyetjet e aplikimit: kush je, në çfarë fushe studion ose punon, për çfarë kërkon ndihmë, formatin që preferon dhe kur je i/e disponueshëm. Kopjoje në emailin tënd ose kliko “Hap programin tënd të emailit”, plotëso përgjigjet dhe dërgoje; aplikimi dorëzohet vetëm pasi ta dërgosh emailin.',
      },
      {
        title: 'Si ta shkruaj një aplikim të mirë?',
        text: 'Ji konkret/e. Në vend të “dua ndihmë me karrierën”, shkruaj p.sh. “dua të kaloj nga marketingu në menaxhim produkti brenda vitit dhe nuk di nga t’ia nis”. Sa më qartë ta përshkruash synimin dhe situatën aktuale, aq më lehtë gjejmë mentorin e duhur.',
      },
      {
        title: 'Po nëse emaili nuk hapet?',
        text: 'Në dritaren që hapet mund të kopjosh adresën, subjektin dhe mesazhin me butonat “Kopjo” dhe t’i ngjitësh në Gmail, Outlook ose çdo shërbim tjetër emaili. Butoni “Hap programin tënd të emailit” përdoret vetëm nëse ke një program emaili të konfiguruar në pajisje.',
      },
      {
        title: 'Si zgjidhet mentori?',
        text: 'Ekipi lexon aplikimin dhe kërkon përputhjen sipas synimit, fushës, përvojës, gjuhës, zonës kohore dhe disponueshmërisë së mentorëve aktivë. Përpara se të lidheni, mentori e sheh aplikimin dhe konfirmon që mund të ndihmojë.',
      },
      {
        title: 'A mund të zgjedh një mentor të caktuar?',
        text: 'Po. Kur aplikon nga profili i një mentori, emri i tij ose i saj plotësohet automatikisht si preferencë. Ekipi e merr parasysh, por përputhja varet nga disponueshmëria e mentorit dhe nuk garantohet. Nëse mentori i zgjedhur nuk është i lirë, të propozojmë një alternativë.',
      },
      {
        title: 'Sa kohë duhet për t’u lidhur me një mentor?',
        text: 'Varet nga fusha jote dhe nga sa mentorë janë të lirë në atë moment. Ekipi të kontakton me email sapo të gjendet një përputhje; nëse nuk ka mentor të përshtatshëm, të njoftojmë dhe të mbajmë në listë.',
      },
      {
        title: 'Sa zgjat mentorimi?',
        text: 'Ka tre formate: një takim i vetëm për një pyetje konkrete, mentorim afatmesëm rreth 6 muaj me një takim në muaj, ose mentorim afatgjatë prej një viti e më shumë. Orarin, kanalin e komunikimit dhe angazhimin i dakordësoni së bashku në takimin e parë.',
      },
      {
        title: 'Si përgatitem për takimin e parë?',
        text: 'Sill synimin tënd, dy-tre pyetje konkrete dhe, nëse ka vend, CV-në ose portofolin. Në takimin e parë njiheni, sqaroni pritshmëritë dhe vendosni ritmin e takimeve. Pas çdo takimi, shëno hapat që do të ndërmarrësh deri në takimin e radhës.',
      },
      {
        title: 'Çfarë pritet nga unë si mentee?',
        text: 'Të marrësh iniciativën për caktimin e takimeve, të vish i/e përgatitur, të respektosh kohën e mentorit dhe të njoftosh me kohë nëse nuk mund të marrësh pjesë. Mentorimi funksionon kur ti e drejton bisedën drejt asaj që të duhet.',
      },
    ],
  },
  {
    group: 'Për mentorët',
    questions: [
      {
        title: 'Si bëhem mentor/e?',
        text: 'Kliko “Apliko si mentor” në krye të faqes ose “Për mentorët” në menynë lart. Hapet një dritare me emailin e gatshëm dhe pyetjet për përvojën, temat ku mund të ndihmosh, disponueshmërinë dhe profilin publik. Ekipi e shqyrton aplikimin dhe të kontakton për hapat e radhës.',
      },
      {
        title: 'Sa kohë kërkon të jesh mentor/e?',
        text: 'Ti vendos. Mund të ofrosh vetëm takime të vetme, një takim në muaj për rreth 6 muaj, ose mentorim afatgjatë. Në aplikim tregon sa persona mund të mbështesësh njëkohësisht dhe sa shpesh mund të takohesh.',
      },
      {
        title: 'A shfaqet profili im publikisht?',
        text: 'Vetëm nëse jep pëlqimin. Me pëlqimin tënd, profili shfaqet në faqen e mentorëve me rolin, fushat, qytetin, gjuhët dhe LinkedIn-in. Nëse nuk je i/e lirë për kërkesa të reja, profili shënohet si “jo i disponueshëm”.',
      },
      {
        title: 'Si i ndryshoj të dhënat ose si tërhiqem?',
        text: 'Shkruaj në illyrianbrains@gmail.com. Mund të përditësosh profilin, të ndryshosh disponueshmërinë ose të tërhiqesh nga programi në çdo kohë.',
      },
    ],
  },
  {
    group: 'Ekipi dhe mbështetja',
    questions: [
      {
        title: 'Kush e koordinon programin?',
        text: 'Ariona Jupi koordinon programin, Doren Calliku ofron mbështetje teknike, Emi Godo koordinon mentorët, Athina koordinon mentees dhe Olta Bici kujdeset për komunikimin dhe partneritetet.',
      },
      {
        title: 'Si mund të kontribuoj në ekip?',
        text: 'Kliko “Bashkohu si kontribues” te faqja Ekipi. Hapet një dritare me emailin e gatshëm ku tregon si dëshiron të ndihmosh, p.sh. me koordinim, komunikim, dizajn, zhvillim web ose organizim eventesh, dhe sa kohë mund të ofrosh.',
      },
      {
        title: 'Çfarë ndodh kur ka problem?',
        text: 'Kontakto ekipin në illyrianbrains@gmail.com. Ndihmojmë me sqarimin e pritshmërive, komunikimin, ose me një mbyllje të rregullt kur bashkëpunimi nuk funksionon, dhe kur është e mundur të lidhim me një mentor tjetër.',
      },
    ],
  },
];

export const programTeam = [
  {
    name: 'Ariona Jupi',
    initials: 'AJ',
    role: 'Koordinimi i programit',
    description:
      'Kujdeset për koordinimin e përgjithshëm të programit dhe bashkërendimin e punës së ekipit.',
  },
  {
    name: 'Doren Calliku',
    initials: 'DC',
    role: 'Mbështetja teknike',
    description:
      'Kujdeset për anën teknike të programit dhe ndihmon me çështjet teknike të platformës.',
  },
  {
    name: 'Emi Godo',
    initials: 'EG',
    role: 'Koordinimi i mentorëve',
    description:
      'Koordinon komunikimin me mentorët dhe pjesëmarrjen e tyre në program.',
  },
  {
    name: 'Athina',
    initials: 'A',
    role: 'Koordinimi i mentees',
    description:
      'Koordinon komunikimin me mentees dhe i orienton gjatë pjesëmarrjes në program.',
  },
  {
    name: 'Olta Bici',
    initials: 'OB',
    role: 'Komunikimi & partneritetet',
    description:
      'Kujdeset për komunikimin e programit dhe koordinimin e partneriteteve.',
  },
];

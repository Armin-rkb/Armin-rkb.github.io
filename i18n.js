// Language support. English lives in index.html itself; this file holds the Dutch text
// for every element marked data-i18n (inner HTML) or data-i18n-attr ("attr:key;attr:key"),
// plus the strings main.js builds at runtime (STR).
// The site opens in the visitor's preferred language (browser setting), and a manual
// choice from the EN / NL switch is remembered in localStorage.

window.LANGS = ["en", "nl"];

window.detectLang = function () {
  try {
    const saved = localStorage.getItem("lang");
    if (window.LANGS.includes(saved)) return saved;
  } catch {}
  for (const l of navigator.languages || [navigator.language || "en"]) {
    const code = String(l).slice(0, 2).toLowerCase();
    if (window.LANGS.includes(code)) return code;
  }
  return "en";
};

window.NL = {
  "meta.title": "Armin Karimi Birgani · Creative Developer",
  "meta.desc": "Armin Karimi Birgani, creative developer. Games, VR en interactieve speelervaringen in Unity en Unreal, AI-ondersteund ontwikkelen met Claude, en de technische kennis om software te leveren die mensen echt gebruiken.",

  skip: "Ga naar projecten",
  "nav.exp": "Ervaring",
  "nav.proj": "Projecten",
  "nav.about": "Over mij",
  "nav.contact": "Contact",

  "hero.eyebrow": "// speler één is binnen",
  "hero.role": "Creative developer. Ik maak",
  "hero.cta": "Bekijk mijn werk",
  resume: "CV ↗",
  "stat.projects": "projecten te zien",
  "stat.companies": "bedrijven waar ik werkte",
  "stat.engines": "engines, plus eigen C++",

  "exp.kicker": "01 — Ervaring",
  "exp.title": "Waar ik heb gewerkt",
  "exp.nc.meta": "Technical Application Specialist · Huidig",
  "exp.nc.body": 'Ik werk aan <a href="https://newcompliance.com/" target="_blank" rel="noopener">ACTiQ</a>, een platform dat ziekenhuissystemen met elkaar verbindt via standaarden als HL7 FHIR, zodat zorgpersoneel communicatie en werkprocessen eenvoudiger maakt. Ik configureer het platform per ziekenhuis, los technische problemen op en vertaal wat zorgteams nodig hebben naar werkende oplossingen.',
  "exp.hulan.meta": "Full Stack Developer · 2025",
  "exp.hulan.body": 'Serious games en apps voor zorg en onderwijs. Ik heb <em>Verfspetters</em> ontworpen, geleid en gebouwd voor <a href="https://hulan.nl/showcase/pillo-play" target="_blank" rel="noopener">Pillo Play</a>, een spelcomputer die je bestuurt met een kussen met druksensor, en nieuwe gameconcepten voor het platform bedacht. Daarnaast maakte ik met React gegamificeerde Nederlandse leesopdrachten voor kinderen met dyslexie in <em>Asgaard Saga</em> en verbeterde ik een Digital Twin-app.',
  "exp.paladin.meta": "Junior Gameplay Programmer · ~1,5 jaar",
  "exp.paladin.body": "Gameplay, prototyping en onderhoud aan <em>Cut the Rope 3</em> voor Apple Arcade en Vision Pro, van prototype tot na de release, plus racechallenges voor <em>Wayward Shoals</em>. Ook hielp ik bij sollicitatiegesprekken met nieuwe collega's.",
  "exp.vertigo.meta": "VR Programmer · Stage",
  "exp.vertigo.body": "Het gevoel van gewicht in VR en het spawnsysteem voor <em>Metro Awakening VR</em> in Unreal Engine 5.",
  "exp.cyborn.meta": "VR Gameplay Programmer · Stage",
  "exp.cyborn.body": "Interactieve objecten, VR-puzzels, mechanics en een kernlevel voor <em>Hubris</em>.",
  "exp.azerion.meta": "Game Programmer · Stages",
  "exp.azerion.body": "Mijn eerste ervaring als programmeur binnen twee grote Nederlandse gamebedrijven.",
  "exp.buas.meta": "Game Development · Afgestudeerd",
  "exp.buas.body": "Teamprojecten in Unity, Unreal en twee eigen C++-engines, allemaal volgens Scrum.",

  "proj.kicker": "02 — Projecten",
  "proj.title": "Wat ik heb gemaakt",
  "filter.all": "Alles",
  "filter.studio": "Studio",
  "filter.university": "Opleiding",
  "filter.personal": "Persoonlijk",

  "about.tag": "een man met vele kleuren",
  "about.kicker": "03 — Over mij",
  "about.title": "Hoi! Ik ben Armin.",
  "about.p1": "Ik ben een creative developer: ik bouw games, VR en interactieve speelervaringen, en gebruik daarvoor de mix van code, design en tools die het best bij het idee past. Ik heb meegewerkt aan projecten bij Paladin Studios, Vertigo Studios en Cyborn, ontwierp en leidde bij Hulan een game voor mensen met een beperking, en vandaag ben ik Technical Application Specialist bij NewCompliance. Het begon allemaal toen ik als kind games uit elkaar haalde, ze modde en eigen maps bouwde om te zien hoe ze werken.",
  "about.p2": 'Tegenwoordig bouw ik veel samen met AI. Ik gebruik Claude Code dagelijks als ontwikkelpartner: features plannen, parallelle agents op losse taken zetten, tests schrijven en code reviewen, terwijl ik zelf de ontwerpkeuzes en de kwaliteitslat bewaak. Zo breng ik een project veel sneller van idee naar speelbare build dan in mijn eentje. Ik bouw ook direct met de Claude API: probeer <a href="lab/quest-forge/">Quest Forge</a>, een tool voor questontwerp die gewoon op deze site draait.',
  "about.p3": "Ik wil altijd blijven groeien. Feedback geven en krijgen vind ik belangrijk, en ik review graag code met collega's zodat we samen meer opvangen. Ik streef naar losgekoppelde, goed leesbare code, en werk net zo makkelijk in het Nederlands als in het Engels.",
  "about.p4": "Groepsprojecten vind ik het leukst: een ruimte vol vriendelijke, getalenteerde mensen die er net zoveel om geven als ik. Buiten werk game ik veel en probeer ik graag nieuwe dingen: kleding maken, fotografie, video, muziek en tekenen.",

  "contact.kicker": "04 — Contact",
  "contact.title": 'Laten we iets<br /><span class="grad">leuks maken.</span>',
  "contact.sub": "Zeg gerust hoi, in het Nederlands of Engels.",
  "contact.copy": "klik om te kopiëren",
  "footer.top": "terug naar boven ↑",
  "modal.did": "Wat ik deed",

  "a.top": "Terug naar boven",
  "a.menu": "Menu openen",
  "a.scroll": "Naar beneden scrollen",
  "a.filter": "Projecten filteren",
  "a.photo": "Armin in een pastelkleurige outfit voor een bruine studioachtergrond",
  "a.close": "Sluiten",
  "a.sides": "Een paar kanten van mij",

  "st.dev": "Developer",
  "st.design": "Game designer",
  "st.photo": "Fotograaf",
  "st.clothes": "Maakt kleding",
  "st.music": "Muziekmaker",
  "st.ai": "AI-bouwer",
  "st.gamer": "Gamer",

  "ghost.exp": "ERVARING",
  "ghost.proj": "PROJECTEN",
  "ghost.contact": "CONTACT",
  now: "nu aan het spelen",
  "band.a": "GAMES ✦ VR ✦ SERIOUS GAMES ✦ AI-TOOLS ✦ PROTOTYPES ✦ LEVEL DESIGN ✦ INTERACTIEVE SPEELERVARINGEN ✦",
  "splat.hint": "psst: klik hier ergens om verf te spetteren",

  "pal.label": "palet uit deze foto · tik om te herschilderen",
  "pal.pink": "Shirtroze",
  "pal.mint": "Vestmint",
  "pal.green": "Zakgroen",
  "pal.cream": "Zakcrème",
  "pal.aqua": "Broekaqua",
  "pal.orange": "Achtergrondoranje",
  "pal.yellow": "Lampgeel",
  "pal.blue": "Lampblauw",
};

window.STR = {
  en: {
    roles: ["games people love.", "VR worlds in Unreal.", "playful things for kids.", "tools with AI in the loop.", "ideas into prototypes."],
    kind: { studio: "Studio", university: "University", personal: "Personal" },
    kindLong: { studio: "Studio", university: "University project", personal: "Personal project" },
    facts: { role: "Role", company: "Company", genre: "Genre", platform: "Platform", engine: "Engine", language: "Language", team: "Team", time: "Time", status: "Status" },
    playOn: (where) => `Play on ${where} ↗`,
    github: "View on GitHub ↗",
    openDetails: "open details",
    imageOf: (title, i) => `${title}, image ${i}`,
    copied: "Email copied. Talk soon!",
    konami: "+30 lives. Hyperspace engaged 🚀",
    swatch: (hex) => `copied: ${hex}. Repainted the room.`,
  },
  nl: {
    roles: ["games waar mensen blij van worden.", "VR-werelden in Unreal.", "speelse ervaringen voor kinderen.", "tools met AI erin.", "van ideeën prototypes."],
    kind: { studio: "Studio", university: "Opleiding", personal: "Persoonlijk" },
    kindLong: { studio: "Studio", university: "Opleidingsproject", personal: "Persoonlijk project" },
    facts: { role: "Rol", company: "Bedrijf", genre: "Genre", platform: "Platform", engine: "Engine", language: "Taal", team: "Team", time: "Duur", status: "Status" },
    playOn: (where) => `Speel op ${where} ↗`,
    github: "Bekijk op GitHub ↗",
    openDetails: "details openen",
    imageOf: (title, i) => `${title}, afbeelding ${i}`,
    copied: "E-mailadres gekopieerd. Tot snel!",
    konami: "+30 levens. Hyperruimte geactiveerd 🚀",
    swatch: (hex) => `gekopieerd: ${hex}. Kamer opnieuw geverfd.`,
  },
};

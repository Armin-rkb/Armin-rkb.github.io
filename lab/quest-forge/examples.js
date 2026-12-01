// Hand-written sample quests in the exact shape the API returns (English and Dutch),
// so visitors without an API key can see what Quest Forge produces.
export const EXAMPLES = [
  {
    seed: {
      en: "A retired lighthouse keeper who still lights the lamp every night, even though the sea dried up years ago.",
      nl: "Een gepensioneerde vuurtorenwachter die elke nacht nog de lamp aansteekt, ook al is de zee jaren geleden opgedroogd.",
    },
    quest: {
      en: {
        title: "The Lamp Over Dry Sand",
        location: "Saltmere, a fishing town at the edge of a white desert",
        giver: { name: "Oda Brannick", role: "retired lighthouse keeper", personality: "stubborn, gentle, keeps exact logbooks" },
        hook: "Oil's running low, and the lamp must burn tonight. Something out there still needs to find its way home.",
        objectives: [
          { verb: "talk", text: "Ask the townsfolk why nobody else will sell Oda lamp oil." },
          { verb: "explore", text: "Follow the old shipping lane across the dry seabed to the wreck of the Merrow." },
          { verb: "find", text: "Recover a sealed oil cask and Oda's missing logbook from the wreck's hold." },
          { verb: "solve", text: "Use the logbook's last entries to re-align the lighthouse lens before dusk." },
        ],
        choice: {
          prompt: "As the lamp comes on, a ghost ship drifts across the sand toward the light, carrying Oda's lost crew.",
          options: [
            { label: "Keep the lamp burning", consequence: "The crew comes ashore for one night of goodbyes, but the ship stays bound to Saltmere and returns every year." },
            { label: "Let the lamp go dark", consequence: "The ship sails on and the crew finally rests; Oda gives you the keys to the lighthouse and leaves town at dawn." },
          ],
        },
        twist: "The logbook shows Oda dried the sea on purpose: a bargain to stop the storm that took the Merrow, paid for with the town's harbour.",
        reward: "Oda's brass spyglass, which reveals hidden paths across the desert, and the town's trust.",
        design_notes: "The quest turns a quiet routine into a mystery the player solves with simple verbs, then hands them an emotional choice instead of a combat climax. The desert-seabed setting lets level designers reuse a wreck as a dungeon without needing water.",
      },
      nl: {
        title: "De lamp boven droog zand",
        location: "Zoutmeer, een vissersdorp aan de rand van een witte woestijn",
        giver: { name: "Oda Brannick", role: "gepensioneerde vuurtorenwachter", personality: "koppig, zachtaardig, houdt nauwkeurige logboeken bij" },
        hook: "De olie raakt op, en vannacht moet de lamp branden. Er is daarbuiten nog iets dat de weg naar huis moet vinden.",
        objectives: [
          { verb: "talk", text: "Vraag de dorpelingen waarom niemand Oda nog lampolie wil verkopen." },
          { verb: "explore", text: "Volg de oude vaarroute over de droge zeebodem naar het wrak van de Merrow." },
          { verb: "find", text: "Haal een verzegeld olievat en Oda's verdwenen logboek uit het ruim van het wrak." },
          { verb: "solve", text: "Gebruik de laatste aantekeningen in het logboek om de lens van de vuurtoren voor de schemering opnieuw af te stellen." },
        ],
        choice: {
          prompt: "Zodra de lamp aangaat, drijft er een spookschip over het zand naar het licht, met Oda's verloren bemanning aan boord.",
          options: [
            { label: "Laat de lamp branden", consequence: "De bemanning komt één nacht aan land om afscheid te nemen, maar het schip blijft aan Zoutmeer gebonden en keert elk jaar terug." },
            { label: "Laat de lamp doven", consequence: "Het schip vaart verder en de bemanning vindt eindelijk rust; Oda geeft je de sleutels van de vuurtoren en verlaat bij zonsopgang het dorp." },
          ],
        },
        twist: "Uit het logboek blijkt dat Oda de zee met opzet heeft laten opdrogen: een ruil om de storm te stoppen die de Merrow verzwolg, betaald met de haven van het dorp.",
        reward: "Oda's koperen verrekijker, die verborgen paden door de woestijn laat zien, en het vertrouwen van het dorp.",
        design_notes: "De quest maakt van een rustige routine een mysterie dat de speler met eenvoudige werkwoorden oplost, en eindigt met een emotionele keuze in plaats van een gevecht. Door de woestijn-zeebodem kunnen leveldesigners een wrak als dungeon gebruiken zonder water nodig te hebben.",
      },
    },
  },
  {
    seed: {
      en: "A vending machine in an abandoned office that only accepts secrets instead of coins.",
      nl: "Een snoepautomaat in een verlaten kantoor die alleen geheimen accepteert in plaats van munten.",
    },
    quest: {
      en: {
        title: "Insert Secret to Continue",
        location: "Floor 13 of the empty Halvorsen Tower",
        giver: { name: "SNAKKO-3000", role: "a sentient vending machine", personality: "chirpy, nosy, terrible at keeping secrets" },
        hook: "Hiya, valued customer! Slot B4 holds the master keycard. Price: one (1) juicy secret. No refunds!",
        objectives: [
          { verb: "explore", text: "Search the abandoned cubicles for sticky notes, diaries and old emails." },
          { verb: "sneak", text: "Get past the cleaning robot that shreds any paper it finds." },
          { verb: "talk", text: "Trade gossip with the office plant, which has heard everything for ten years." },
          { verb: "deliver", text: "Feed three secrets to SNAKKO-3000, each juicier than the last." },
        ],
        choice: {
          prompt: "SNAKKO's final slot only accepts a secret about you.",
          options: [
            { label: "Tell the truth", consequence: "You get the keycard, but SNAKKO will blurt your secret to the next customer who walks in." },
            { label: "Feed it a lie", consequence: "SNAKKO jams, the floor's power dies and you have to find another way down in the dark." },
          ],
        },
        twist: "The secrets you collected all point to the same person: SNAKKO was built by the CEO to collect evidence before the company vanished.",
        reward: "The master keycard and a can of Mystery Soda that changes flavour depending on your last choice.",
        design_notes: "Collecting secrets turns a plain fetch quest into environmental storytelling, so players learn the tower's history while they play. The final choice is comic on the surface but asks the player what they are willing to give up.",
      },
      nl: {
        title: "Werp een geheim in om door te gaan",
        location: "Verdieping 13 van de lege Halvorsen-toren",
        giver: { name: "SNAKKO-3000", role: "een snoepautomaat met een eigen wil", personality: "vrolijk, nieuwsgierig, kan echt geen geheim bewaren" },
        hook: "Hallo, gewaardeerde klant! In vakje B4 ligt de hoofdsleutelkaart. Prijs: één (1) sappig geheim. Geld terug? Nooit!",
        objectives: [
          { verb: "explore", text: "Doorzoek de verlaten werkplekken op plakbriefjes, dagboeken en oude e-mails." },
          { verb: "sneak", text: "Sluip langs de schoonmaakrobot die elk stuk papier versnippert dat hij vindt." },
          { verb: "talk", text: "Ruil roddels met de kantoorplant, die al tien jaar alles hoort." },
          { verb: "deliver", text: "Voer SNAKKO-3000 drie geheimen, elk sappiger dan het vorige." },
        ],
        choice: {
          prompt: "SNAKKO's laatste vakje accepteert alleen een geheim over jou.",
          options: [
            { label: "Vertel de waarheid", consequence: "Je krijgt de sleutelkaart, maar SNAKKO flapt je geheim eruit bij de volgende klant die binnenkomt." },
            { label: "Voer hem een leugen", consequence: "SNAKKO loopt vast, de stroom op de verdieping valt uit en je moet in het donker een andere weg naar beneden vinden." },
          ],
        },
        twist: "Alle geheimen die je verzamelde wijzen naar dezelfde persoon: de directeur bouwde SNAKKO om bewijs te verzamelen voordat het bedrijf verdween.",
        reward: "De hoofdsleutelkaart en een blikje Mysteriefris dat van smaak verandert afhankelijk van je laatste keuze.",
        design_notes: "Door geheimen te verzamelen wordt een simpele haal-en-breng-quest omgevingsverhaal, zodat spelers tijdens het spelen de geschiedenis van de toren ontdekken. De laatste keuze is aan de oppervlakte grappig, maar vraagt de speler wat hij bereid is op te geven.",
      },
    },
  },
];

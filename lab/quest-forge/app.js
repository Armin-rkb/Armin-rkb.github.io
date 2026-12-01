// Quest Forge: Claude API structured outputs in a static page.
// vendor.js is the official Anthropic TypeScript SDK + Zod, bundled for the browser
// (see README.md in this folder for how to rebuild it).
import { Anthropic, betaZodOutputFormat, z } from "./vendor.js";
import { EXAMPLES } from "./examples.js";

/* ---------- The quest shape Claude must return ---------- */
const Quest = z.object({
  title: z.string().describe("Short, evocative quest title"),
  location: z.string().describe("Where the quest starts"),
  giver: z.object({
    name: z.string(),
    role: z.string().describe("Who they are in one short phrase"),
    personality: z.string().describe("Two or three traits a writer can voice"),
  }),
  hook: z.string().describe("The giver's opening line of dialogue, in their own voice"),
  objectives: z.array(z.object({
    verb: z.enum(["talk", "explore", "find", "craft", "solve", "sneak", "fight", "escort", "deliver"]),
    text: z.string().describe("What the player does, in one sentence"),
  })).describe("3 to 5 steps, using varied verbs"),
  choice: z.object({
    prompt: z.string().describe("The decision the player faces near the end"),
    options: z.array(z.object({
      label: z.string(),
      consequence: z.string().describe("What changes in the world because of it"),
    })).describe("Exactly 2 options, neither obviously right"),
  }),
  twist: z.string().describe("A reveal that recontextualises the quest"),
  reward: z.string().describe("What the player gets, ideally more than loot"),
  design_notes: z.string().describe("Two sentences from a game designer on why this quest is fun to play"),
});

const SYSTEM = `You are a senior narrative and quest designer. Turn the player's seed into one compact side quest that takes 15 to 25 minutes to play.
Good quests here: a hook that makes the player curious within one line, objectives that vary in verb so the pacing changes, a late choice where both options cost something, and a twist that makes the player see the opening differently.
Keep every field tight and concrete: names, objects and places a level designer could build. Match the requested tone. Keep it suitable for a general audience.
Write every text field in the language the user message asks for. The objective verbs stay as the English enum values.`;

const MODEL = "claude-opus-5-5";

/* ---------- Language (shared with the portfolio via ../../i18n.js) ---------- */
let lang = window.detectLang ? window.detectLang() : "en";

const QF_NL = {
  kicker: "// lab-experiment",
  lede: "Beschrijf een personage, een plek of een gevoel. Claude ontwerpt er een speelbare side quest omheen: een opdrachtgever, doelen, een echte keuze en een twist, als game-klare JSON die je zo in een dialoog- of questsysteem laadt.",
  forgeH: "Smeed een quest",
  seed: "Startidee",
  seedPh: "Een gepensioneerde vuurtorenwachter die elke nacht nog de lamp aansteekt, ook al is de zee jaren geleden opgedroogd.",
  tone: "Sfeer",
  cozy: "Knus",
  eerie: "Griezelig",
  heroic: "Heldhaftig",
  comedic: "Grappig",
  keySum: "Gebruik je eigen Claude API-key",
  keyLabel: "Anthropic API-key",
  keyFine: "Je key blijft alleen in het geheugen van dit tabblad en gaat rechtstreeks van je browser naar Anthropic. Hij wordt nergens opgeslagen of heen gestuurd, en is weg zodra je de pagina sluit. Elke quest kost een paar cent op je account.",
  forge: "Smeed met Claude",
  example: "Toon een voorbeeld",
  copyJson: "Kopieer JSON",
  howH: "Hoe het werkt",
  how1: "<b>Structured outputs.</b> De vorm van de quest is een Zod-schema dat als outputformaat naar de Claude API gaat, dus elk antwoord is geldige JSON in precies die vorm. Geen regex-gepuzzel, geen “antwoord alsjeblieft in JSON”.",
  how2: "<b>Prompt vanuit de designer.</b> De systeemprompt vraagt om quests die de tijd van de speler respecteren: een heldere hook, doelen met afwisselende werkwoorden en een keuze met voelbare gevolgen.",
  how3: "<b>Veilig falen.</b> Getypeerde SDK-fouten voor foute keys en rate limits, een fallbackmodel aan de serverkant als een verzoek wordt geweigerd, en een duidelijke melding in plaats van een kapotte pagina.",
  how4: "<b>Geen backend.</b> Een statische pagina op GitHub Pages die de officiële Anthropic TypeScript SDK in de browser gebruikt, met je eigen key.",
  footer: "Gemaakt door Armin Karimi Birgani met de Claude API",
  back: "terug naar portfolio ↑",
};

const STR = {
  en: {
    toneNames: { cozy: "cozy", eerie: "eerie", heroic: "heroic", comedic: "comedic" },
    language: "English",
    sample: "sample quest",
    forgedBy: (m) => `forged by ${m}`,
    objectives: "Objectives", choice: "The choice", twist: "Twist", reward: "Reward", notes: "Designer's note: ",
    needKey: "Add your Anthropic API key to forge a new quest, or press “Show an example”.",
    forging: "Forging… Claude is designing your quest (about 20 to 40 seconds).",
    refused: "Claude declined this seed. Try a different idea.",
    incomplete: "The quest came back incomplete. Please try again.",
    done: "Done. Forge again for a different take on the same seed.",
    badKey: "That API key was rejected. Check it and try again.",
    noModel: "This key isn't allowed to use that model.",
    rate: "Rate limited. Wait a moment and try again.",
    bad: (m) => `The request was rejected: ${m}`,
    conn: "Couldn't reach the Claude API. Check your connection.",
    api: (s) => `Claude API error ${s ?? ""}. Please try again.`,
    other: "Something went wrong. Please try again.",
    sampleShown: "A sample quest, written to show the format. Add your key to forge your own.",
    viewJson: "View JSON", hideJson: "Hide JSON", copied: "Copied ✓", copyFail: "Copy failed", copyJson: "Copy JSON",
  },
  nl: {
    toneNames: { cozy: "knus", eerie: "griezelig", heroic: "heldhaftig", comedic: "grappig" },
    language: "Dutch (Nederlands)",
    sample: "voorbeeldquest",
    forgedBy: (m) => `gesmeed door ${m}`,
    objectives: "Doelen", choice: "De keuze", twist: "Twist", reward: "Beloning", notes: "Notitie van de designer: ",
    needKey: "Voeg je Anthropic API-key toe om een nieuwe quest te smeden, of klik op “Toon een voorbeeld”.",
    forging: "Bezig met smeden… Claude ontwerpt je quest (ongeveer 20 tot 40 seconden).",
    refused: "Claude weigerde dit idee. Probeer een ander idee.",
    incomplete: "De quest kwam onvolledig terug. Probeer het opnieuw.",
    done: "Klaar. Smeed opnieuw voor een andere versie van hetzelfde idee.",
    badKey: "Deze API-key werd geweigerd. Controleer hem en probeer het opnieuw.",
    noModel: "Deze key mag dat model niet gebruiken.",
    rate: "Te veel verzoeken. Wacht even en probeer het opnieuw.",
    bad: (m) => `Het verzoek werd geweigerd: ${m}`,
    conn: "Kan de Claude API niet bereiken. Controleer je verbinding.",
    api: (s) => `Claude API-fout ${s ?? ""}. Probeer het opnieuw.`,
    other: "Er ging iets mis. Probeer het opnieuw.",
    sampleShown: "Een voorbeeldquest, geschreven om het formaat te laten zien. Voeg je key toe om er zelf een te smeden.",
    viewJson: "Toon JSON", hideJson: "Verberg JSON", copied: "Gekopieerd ✓", copyFail: "Kopiëren mislukt", copyJson: "Kopieer JSON",
  },
};
const S = () => STR[lang];

/* ---------- DOM ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const seedEl = $("#seed"), keyEl = $("#api-key"), statusEl = $("#status");
const forgeBtn = $("#forge"), exampleBtn = $("#example");
const out = $("#out"), questEl = $("#quest"), jsonEl = $("#json"), toggleBtn = $("#toggle-json");
let tone = "cozy", current = null, currentSample = false, exampleIdx = 0;

function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    if (el._en == null) el._en = el.innerHTML;
    el.innerHTML = lang === "nl" ? QF_NL[el.dataset.i18n] ?? el._en : el._en;
  });
  $$("[data-i18n-attr]").forEach((el) => {
    el._enAttr ??= {};
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      if (el._enAttr[attr] == null) el._enAttr[attr] = el.getAttribute(attr);
      el.setAttribute(attr, lang === "nl" ? QF_NL[key] ?? el._enAttr[attr] : el._enAttr[attr]);
    }
  });
  $$(".lang-btn [data-l]").forEach((s) => s.classList.toggle("on", s.dataset.l === lang));
  $(".lang-btn").dataset.lang = lang;
  toggleBtn.textContent = jsonEl.hidden ? S().viewJson : S().hideJson;
}
applyLang();

$(".lang-btn").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  btn.classList.remove("flip"); void btn.offsetWidth; btn.classList.add("flip");
  lang = lang === "nl" ? "en" : "nl";
  try { localStorage.setItem("lang", lang); } catch {}
  applyLang();
  // a shown sample switches language with the page; a forged quest stays as Claude wrote it
  if (current && currentSample) {
    const ex = EXAMPLES[(exampleIdx - 1 + EXAMPLES.length) % EXAMPLES.length];
    if (seedEl.value === ex.seed[lang === "nl" ? "en" : "nl"]) seedEl.value = ex.seed[lang];
    render(ex.quest[lang], { sample: true, scroll: false });
  } else if (current) {
    render(current, { scroll: false });
  }
  if (statusEl.textContent) setStatus("");
});

$$(".tones .chip").forEach((chip) => chip.addEventListener("click", () => {
  $$(".tones .chip").forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-checked", "false"); });
  chip.classList.add("active"); chip.setAttribute("aria-checked", "true");
  tone = chip.dataset.tone;
}));

const setStatus = (msg, isError = false) => { statusEl.textContent = msg; statusEl.classList.toggle("error", isError); };

/* ---------- Render (everything goes through textContent, never innerHTML) ---------- */
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function render(q, { sample = false, scroll = true } = {}) {
  current = q;
  currentSample = sample;
  const s = S();
  questEl.replaceChildren();
  questEl.append(el("span", "q-tag mono" + (sample ? " sample" : ""), sample ? s.sample : s.forgedBy(MODEL)));
  questEl.append(el("h3", null, q.title));
  questEl.append(el("p", "q-sub", `${q.giver.name}, ${q.giver.role} · ${q.location}`));

  const hook = el("blockquote", "q-hook", `“${q.hook}”`);
  hook.append(el("cite", null, `${q.giver.name}: ${q.giver.personality}`));
  questEl.append(hook);

  questEl.append(el("h4", null, s.objectives));
  const steps = el("ol", "q-steps");
  for (const o of q.objectives) {
    const li = el("li");
    li.append(el("span", null, o.text), el("span", "verb", o.verb));
    steps.append(li);
  }
  questEl.append(steps);

  questEl.append(el("h4", null, s.choice));
  questEl.append(el("p", "q-choice-prompt", q.choice.prompt));
  const opts = el("div", "q-options");
  for (const o of q.choice.options) {
    const d = el("div");
    d.append(el("b", null, o.label), el("p", null, o.consequence));
    opts.append(d);
  }
  questEl.append(opts);

  questEl.append(el("h4", null, s.twist), el("p", "q-twist", q.twist));
  questEl.append(el("h4", null, s.reward), el("p", "q-reward", q.reward));
  const notes = el("p", "q-notes");
  notes.append(el("b", null, s.notes), document.createTextNode(q.design_notes));
  questEl.append(notes);

  jsonEl.textContent = JSON.stringify(q, null, 2);
  out.hidden = false;
  if (scroll) out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

/* ---------- Forge with Claude ---------- */
async function forge() {
  const s = S();
  const seed = seedEl.value.trim() || seedEl.placeholder;
  const apiKey = keyEl.value.trim();
  if (!apiKey) {
    $("#key-box").open = true;
    keyEl.focus();
    setStatus(s.needKey, true);
    return;
  }

  forgeBtn.disabled = true;
  setStatus(s.forging);
  try {
    const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await client.beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // if a request is declined, the API retries it on a suitable model
      output_config: { effort: "medium", format: betaZodOutputFormat(Quest) },
      system: SYSTEM,
      messages: [{ role: "user", content: `Language: ${s.language}\nTone: ${STR.en.toneNames[tone]}\nSeed: ${seed}` }],
    });

    if (response.stop_reason === "refusal") {
      setStatus(s.refused, true);
      return;
    }
    if (response.stop_reason === "max_tokens" || !response.parsed_output) {
      setStatus(s.incomplete, true);
      return;
    }
    render(response.parsed_output);
    setStatus(s.done);
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) setStatus(s.badKey, true);
    else if (err instanceof Anthropic.PermissionDeniedError) setStatus(s.noModel, true);
    else if (err instanceof Anthropic.RateLimitError) setStatus(s.rate, true);
    else if (err instanceof Anthropic.BadRequestError) setStatus(s.bad(err.message), true);
    else if (err instanceof Anthropic.APIConnectionError) setStatus(s.conn, true);
    else if (err instanceof Anthropic.APIError) setStatus(s.api(err.status), true);
    else { setStatus(s.other, true); console.error(err); }
  } finally {
    forgeBtn.disabled = false;
  }
}

forgeBtn.addEventListener("click", forge);
seedEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) forge(); });

exampleBtn.addEventListener("click", () => {
  const ex = EXAMPLES[exampleIdx++ % EXAMPLES.length];
  seedEl.value = ex.seed[lang];
  render(ex.quest[lang], { sample: true });
  setStatus(S().sampleShown);
});

/* ---------- JSON tools ---------- */
toggleBtn.addEventListener("click", () => {
  jsonEl.hidden = !jsonEl.hidden;
  toggleBtn.setAttribute("aria-expanded", String(!jsonEl.hidden));
  toggleBtn.textContent = jsonEl.hidden ? S().viewJson : S().hideJson;
});
$("#copy-json").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  if (!current) return;
  try {
    await navigator.clipboard.writeText(JSON.stringify(current, null, 2));
    btn.textContent = S().copied;
  } catch {
    btn.textContent = S().copyFail;
  }
  setTimeout(() => (btn.textContent = S().copyJson), 1600);
});

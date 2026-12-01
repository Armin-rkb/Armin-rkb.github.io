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
Keep every field tight and concrete: names, objects and places a level designer could build. Match the requested tone. Keep it suitable for a general audience.`;

const MODEL = "claude-opus-5-5";

/* ---------- DOM ---------- */
const $ = (s) => document.querySelector(s);
const seedEl = $("#seed"), keyEl = $("#api-key"), statusEl = $("#status");
const forgeBtn = $("#forge"), exampleBtn = $("#example");
const out = $("#out"), questEl = $("#quest"), jsonEl = $("#json");
let tone = "cozy", current = null, exampleIdx = 0;

document.querySelectorAll(".tones .chip").forEach((chip) => chip.addEventListener("click", () => {
  document.querySelectorAll(".tones .chip").forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-checked", "false"); });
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

function render(q, { sample = false } = {}) {
  current = q;
  questEl.replaceChildren();
  questEl.append(el("span", "q-tag mono" + (sample ? " sample" : ""), sample ? "sample quest" : `forged by ${MODEL}`));
  questEl.append(el("h3", null, q.title));
  questEl.append(el("p", "q-sub", `${q.giver.name}, ${q.giver.role} · ${q.location}`));

  const hook = el("blockquote", "q-hook", `“${q.hook}”`);
  hook.append(el("cite", null, `${q.giver.name}: ${q.giver.personality}`));
  questEl.append(hook);

  questEl.append(el("h4", null, "Objectives"));
  const steps = el("ol", "q-steps");
  for (const o of q.objectives) {
    const li = el("li");
    li.append(el("span", null, o.text), el("span", "verb", o.verb));
    steps.append(li);
  }
  questEl.append(steps);

  questEl.append(el("h4", null, "The choice"));
  questEl.append(el("p", "q-choice-prompt", q.choice.prompt));
  const opts = el("div", "q-options");
  for (const o of q.choice.options) {
    const d = el("div");
    d.append(el("b", null, o.label), el("p", null, o.consequence));
    opts.append(d);
  }
  questEl.append(opts);

  questEl.append(el("h4", null, "Twist"), el("p", "q-twist", q.twist));
  questEl.append(el("h4", null, "Reward"), el("p", "q-reward", q.reward));
  const notes = el("p", "q-notes");
  notes.append(el("b", null, "Designer's note: "), document.createTextNode(q.design_notes));
  questEl.append(notes);

  jsonEl.textContent = JSON.stringify(q, null, 2);
  out.hidden = false;
  out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

/* ---------- Forge with Claude ---------- */
async function forge() {
  const seed = seedEl.value.trim() || seedEl.placeholder;
  const apiKey = keyEl.value.trim();
  if (!apiKey) {
    $("#key-box").open = true;
    keyEl.focus();
    setStatus("Add your Anthropic API key to forge a new quest, or press “Show an example”.", true);
    return;
  }

  forgeBtn.disabled = true;
  setStatus("Forging… Claude is designing your quest (about 20 to 40 seconds).");
  try {
    const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await client.beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // if a request is declined, the API retries it on a suitable model
      output_config: { effort: "medium", format: betaZodOutputFormat(Quest) },
      system: SYSTEM,
      messages: [{ role: "user", content: `Tone: ${tone}\nSeed: ${seed}` }],
    });

    if (response.stop_reason === "refusal") {
      setStatus("Claude declined this seed. Try a different idea.", true);
      return;
    }
    if (response.stop_reason === "max_tokens" || !response.parsed_output) {
      setStatus("The quest came back incomplete. Please try again.", true);
      return;
    }
    render(response.parsed_output);
    setStatus("Done. Forge again for a different take on the same seed.");
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) setStatus("That API key was rejected. Check it and try again.", true);
    else if (err instanceof Anthropic.PermissionDeniedError) setStatus("This key isn't allowed to use that model.", true);
    else if (err instanceof Anthropic.RateLimitError) setStatus("Rate limited. Wait a moment and try again.", true);
    else if (err instanceof Anthropic.BadRequestError) setStatus(`The request was rejected: ${err.message}`, true);
    else if (err instanceof Anthropic.APIConnectionError) setStatus("Couldn't reach the Claude API. Check your connection.", true);
    else if (err instanceof Anthropic.APIError) setStatus(`Claude API error ${err.status ?? ""}. Please try again.`, true);
    else { setStatus("Something went wrong. Please try again.", true); console.error(err); }
  } finally {
    forgeBtn.disabled = false;
  }
}

forgeBtn.addEventListener("click", forge);
seedEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) forge(); });

exampleBtn.addEventListener("click", () => {
  const ex = EXAMPLES[exampleIdx++ % EXAMPLES.length];
  seedEl.value = ex.seed;
  render(ex.quest, { sample: true });
  setStatus("A sample quest, written to show the format. Add your key to forge your own.");
});

/* ---------- JSON tools ---------- */
$("#toggle-json").addEventListener("click", (e) => {
  jsonEl.hidden = !jsonEl.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!jsonEl.hidden));
  e.currentTarget.textContent = jsonEl.hidden ? "View JSON" : "Hide JSON";
});
$("#copy-json").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  if (!current) return;
  try {
    await navigator.clipboard.writeText(JSON.stringify(current, null, 2));
    btn.textContent = "Copied ✓";
  } catch {
    btn.textContent = "Copy failed";
  }
  setTimeout(() => (btn.textContent = "Copy JSON"), 1600);
});

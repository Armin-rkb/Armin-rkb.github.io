# Quest Forge

A static page that uses the Claude API to design side quests as structured JSON.

- `index.html`, `quest-forge.css`: the page (reuses the portfolio's `styles.css` tokens).
- `app.js`: the Zod quest schema, the system prompt, the API call and rendering.
- `examples.js`: hand-written sample quests in the same shape, shown without an API key.
- `vendor.js`: the official Anthropic TypeScript SDK and Zod, bundled for the browser so the page needs no CDN.

## How the call works

`client.beta.messages.parse` with `output_config.format: betaZodOutputFormat(Quest)` so the reply is
always valid JSON in the quest shape, `effort: "medium"`, and `fallbacks: "default"` (beta
`server-side-fallback-2026-07-01`) so a declined request is retried on a suitable model.
The visitor's key is only held in memory and sent from their browser straight to Anthropic
(`dangerouslyAllowBrowser: true` is what allows that).

## Rebuild vendor.js

```bash
npm i @anthropic-ai/sdk@1.15.0 zod@4.6.7 esbuild@0.28.2
cat > vendor-entry.mjs <<'JS'
export { default as Anthropic } from "@anthropic-ai/sdk";
export { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
export { z } from "zod";
JS
npx esbuild vendor-entry.mjs --bundle --format=esm --minify --platform=browser --legal-comments=eof --outfile=vendor.js
```

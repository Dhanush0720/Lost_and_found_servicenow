# Note: moving the AI matcher to the Generative AI Controller

Status: documentation only. The code is unchanged, because the Generative AI Controller is not installed on the development PDI (checked 2026-12-09: Now Assist Core is active; the `sn_generative_ai` scope and the controller API are not present).

## How the matcher works today

`src/server/business-rules/ai-matcher.ts`, called by an async business rule when a lost or found item is saved:

1. Picks up to 8 same-category candidates with a rule score of at least 15.
2. Builds one prompt with cleaned fields only (title, category, brand, colour, description without phone numbers or emails, location, date), and optionally a photo, never an ID card.
3. Sends it with `RESTMessageV2` to an OpenAI-compatible chat endpoint (property `ai.endpoint`, key in `ai.api_key`).
4. Parses a JSON reply of `{ index, similarity, reason }`, blends it with the rule score (`ai.weight`), and writes *AI similarity* and *AI reasoning* on the match.
5. On any failure the rule-based score stays.

## What changes with the Generative AI Controller

The controller replaces steps 3 and the key handling. The prompt, the parsing, the blending and the fallback stay.

| Today | With the controller |
|---|---|
| Endpoint and API key in app properties | Provider and credentials configured once by an admin in the Generative AI Controller (connection and credential records), not in the app |
| `RESTMessageV2` call in `callModel()` | A call to the controller's scripted API with a generic prompt capability |
| Any OpenAI-compatible provider | The providers the controller supports on that instance (for example Now LLM or Azure OpenAI) |
| Usage invisible to admins | Calls appear in the controller's logs and usage reports |

## Steps, once the plugin is active

1. **Activate and configure.** Install the Generative AI Controller from the ServiceNow Store, choose a provider, and create its credential. Check that a "generic prompt" capability is available.
2. **Confirm the API on that instance.** Look up the controller's script API and its request and response shape in the instance's documentation. Do not write code against an assumed shape.
3. **Change only `callModel()`.** Keep its signature (prompt in, reply text or `null` out) so `buildPrompt`, `parseAiResponse`, `blendScore` and the fallback do not change. Choose the transport with a property, for example `ai.provider = rest | controller`, so the current path still works on instances without the plugin.
4. **Cross-scope access.** Add a cross-scope privilege for the controller's API in `src/fluent/security/`.
5. **Photos.** Check whether the chosen provider accepts images through the controller. If not, send text only; the rule score still covers the rest.
6. **Tests.** Extend `tests/ai-matcher.test.ts` with a mock of the controller call: one call per item, no personal data in the prompt, fallback on error.
7. **Retire** `ai.endpoint` and `ai.api_key` once the controller path has run on the demo data.

## Why it is worth doing

- No API key stored in the app.
- Admins choose and change the model without a code change.
- Usage and errors are visible in one place, next to the platform's other AI features.

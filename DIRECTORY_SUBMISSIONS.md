# PipeDM MCP Directory & Distribution Submission Playbook

Ready-to-execute submission checklist and copy-paste metadata for publishing `pipedm-mcp` (`io.github.vinzify/pipedm-mcp`) across every major MCP registry, AI connector directory, OpenAI GPT Store, and n8n workflow library.

> **Pre-Flight Prerequisite:** Push `mcp-package/` to a public GitHub repo `https://github.com/vinzify/pipedm-mcp` and publish `pipedm-mcp@1.1.3` to npm first so every directory can verify package ownership and clone links.

```bash
# 0. Publish GitHub repo & npm package first
cd /home/vinz/Storage/extension/pipedm/mcp-package
npm run check
npm pack --dry-run
npm login
npm publish --access public
```

---

## 1. Official MCP Registry (`registry.modelcontextprotocol.io`)

The manifest `server.json` in this package already conforms to `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json` and `package.json` includes `"mcpName": "io.github.vinzify/pipedm-mcp"` for npm ownership validation.

### Exact CLI Execution Steps

```bash
# Install mcp-publisher (macOS/Linux Homebrew or Go/binary release)
brew install mcp-publisher
# Or via Go:
# go install github.com/modelcontextprotocol/registry/cmd/mcp-publisher@latest

cd /home/vinz/Storage/extension/pipedm/mcp-package

# 1. Validate server.json against the 2025-12-11 schema
mcp-publisher validate

# 2. Authenticate with GitHub (verifies io.github.vinzify/* namespace)
mcp-publisher login github

# 3. Publish both the Streamable HTTP remote & npm stdio package
mcp-publisher publish

# 4. Verify live listing in the Official MCP Registry
curl -s "https://registry.modelcontextprotocol.io/v0/servers?search=pipedm" | jq .
```

### Checklist
- [ ] `https://github.com/vinzify/pipedm-mcp` is public and contains `server.json`, `package.json`, `README.md`, `LICENSE`.
- [ ] `pipedm-mcp@1.1.3` is live on `npmjs.com` with `"mcpName": "io.github.vinzify/pipedm-mcp"`.
- [ ] `https://pipedm.com/mcp` returns HTTP 200 JSON discovery metadata on `GET`.
- [ ] `mcp-publisher validate` exits 0 with zero schema warnings.
- [ ] `mcp-publisher publish` succeeds and server appears in `/v0/servers?search=pipedm`.

---

## 2. Anthropic Claude Connectors Directory (`https://claude.ai/directory/manage`)

- **Portal URL:** `https://claude.ai/directory/manage` -> **Submit new -> MCP connector**
- **Account Requirement:** Paid Claude account (Pro / Max / Team Owner / Enterprise Owner). Ownership stays permanently tied to the submitting account.

### Technical Pre-Flight Gate (CRITICAL BEFORE CLICKING SUBMIT)
Users can ALREADY connect PipeDM today as a **Custom Connector** via Bearer token (`Authorization: Bearer pdm_live_...`), but Anthropic's **Public Connectors Directory** automated scan currently enforces two extra protocol requirements on the Worker (`cloudflare/worker/src/agents.js`):
1. **OAuth 2.1 with PKCE** discovery endpoints (`/.well-known/oauth-protected-resource`, `/.well-known/oauth-authorization-server`, dynamic client registration + PKCE token exchange) responding in `< 10s` for user-authenticated connectors.
2. **MCP Tool Annotations** on all 11 tools in `MCP_TOOLS`: each tool must declare `annotations: { title, readOnlyHint, destructiveHint, idempotentHint, openWorldHint }` (for example `readOnlyHint: true` on `get_pipeline_briefing`, `list_leads`, `get_lead_dossier`, `list_pending_drafts`, `get_agent_activity`; `readOnlyHint: false, destructiveHint: false` on `upsert_lead`, `update_lead_stage`, `add_lead_note`, `create_smart_link`, `queue_dm_draft`, `resolve_dm_draft`).
3. **Clean Tool Descriptions:** Confirm zero prompt-injection directives or cross-tool forcing instructions in tool descriptions.

### Copy-Paste Directory Metadata
- **Connector Name:** `PipeDM`
- **Remote MCP URL:** `https://pipedm.com/mcp`
- **Tagline (148 / 200 chars):**
  `24/7 ban-safe social DM CRM for Instagram, LinkedIn, WhatsApp, X, Messenger & TikTok. Triage leads and queue human-approved DM drafts.`
- **Detailed Description (1,048 / 2,000 chars):**
  ```text
  PipeDM connects Claude directly to your multi-social DM sales pipeline across Instagram, LinkedIn (Messaging & Sales Navigator Inbox), WhatsApp Web, X (Twitter), Facebook Messenger, and TikTok, working 24/7 even when your computer is turned off.

  With 11 scoped tools, 3 live pipeline resources, and 3 closer prompts, Claude can:
  - Run 1-call pipeline briefings showing active deal value, won revenue, overdue follow-ups, and prospects who clicked your Smart Tracked Links in the last 72 hours.
  - Search leads by platform, stage, or urgency and inspect full lead dossiers with private note history.
  - Update pipeline stages, deal values, owners, follow-up alarm presets, and append timestamped notes.
  - Mint bot-filtered pipedm.com/r/... Smart Tracked Links for proposals, Looms, or booking pages.
  - Queue personalized DM follow-up drafts with instant 1-tap Slack, Discord, or Telegram mobile review pings.

  Human-in-the-Loop Safety Guarantee:
  PipeDM never auto-sends social DMs, never scrapes social accounts, and never requests social passwords or session cookies. Agents can only queue drafts; a human always reviews and taps Send manually inside pipedm.com/app or the browser sidebar.
  ```
- **Categories:** `Sales & CRM`, `Productivity`
- **Icon URL:** `https://pipedm.com/assets/icon128.png` (upload 512x512 PNG exported from brand mark if portal requests >= 512px)
- **Documentation URL:** `https://pipedm.com/agents`
- **Privacy Policy URL:** `https://pipedm.com/privacy`
- **Support Contact:** `vincenzo@vcreative.it`
- **Reviewer Testing Note:** Provision a dedicated sandbox workspace key (`pdm_live_...` with all 5 scopes, seeded with 6 realistic demo leads) and revoke immediately after approval.

---

## 3. Glama (`https://glama.ai/mcp/servers`)

- **Submission URL:** `https://glama.ai/mcp/servers` -> **Submit Server**
- **GitHub Repository URL:** `https://github.com/vinzify/pipedm-mcp`
- **Server Name:** `PipeDM`
- **Category:** `CRM & Sales` / `Marketing & Social`
- **Tags:** `crm`, `sales-pipeline`, `social-dm`, `linkedin`, `instagram`, `whatsapp`, `human-in-the-loop`, `remote-mcp`
- **Short Description:**
  `24/7 ban-safe Remote MCP server & zero-dep stdio bridge for multi-social DM sales pipelines across Instagram, LinkedIn + Sales Navigator, WhatsApp Web, X, Messenger, and TikTok. Queues human-approved DM drafts with zero auto-DMs or social cookies.`
- **Optional `glama.json` (if claiming maintainer badge in repo root):**
  ```json
  {
    "$schema": "https://glama.ai/mcp/schemas/server.json",
    "maintainers": ["vinzify"]
  }
  ```

---

## 4. `mcp.so` & `mcpservers.org`

### `mcp.so`
- **Submission URL:** `https://mcp.so/submit`
- **Title:** `PipeDM Remote MCP (Social DM CRM)`
- **URL / Repo:** `https://github.com/vinzify/pipedm-mcp`
- **Homepage:** `https://pipedm.com/agents`
- **Transport:** `Streamable HTTP (https://pipedm.com/mcp)` + `stdio (npx -y pipedm-mcp)`
- **Category:** `CRM`, `Sales`, `Social Media`
- **Description:**
  `Connect Claude, Cursor, Codex, and ChatGPT to your 6-inbox social DM sales pipeline (Instagram, LinkedIn + Sales Navigator, WhatsApp Web, X, Messenger, TikTok) 24/7 even when your PC is off. 11 tools, 5 SHA-256 scoped key permissions, bot-filtered Smart Tracked Links, and human-in-the-loop DM draft queuing with zero auto-DM ban risk.`

### `mcpservers.org`
- **Submission URL:** `https://mcpservers.org/submit`
- **Name:** `PipeDM`
- **GitHub URL:** `https://github.com/vinzify/pipedm-mcp`
- **Website:** `https://pipedm.com/agents`
- **Category:** `Customer Relationship Management` / `Sales`
- **Summary:**
  `Ban-safe 24/7 Remote MCP server for managing DM sales pipelines across Instagram, LinkedIn, WhatsApp Web, X, Messenger, and TikTok with human-approved draft queuing.`

---

## 5. `awesome-mcp-servers` GitHub PRs

Target both primary community lists:
- `https://github.com/punkpeye/awesome-mcp-servers`
- `https://github.com/wong2/awesome-mcp-servers`
- `https://github.com/modelcontextprotocol/servers` (Community Servers section, if open to PRs)

### Exact Copy-Paste Markdown Bullet Line (Customer Data / CRM / Sales section)

```markdown
- [vinzify/pipedm-mcp](https://github.com/vinzify/pipedm-mcp) 📇 ☁️ - 24/7 Remote MCP server (`https://pipedm.com/mcp`) and zero-dependency `npx` stdio bridge for PipeDM, a ban-safe multi-social DM sales pipeline CRM across Instagram, LinkedIn (+ Sales Navigator), WhatsApp Web, X, Messenger, and TikTok. 11 scoped tools for pipeline triage, Smart Tracked Links, and human-in-the-loop DM draft queuing (zero auto-DMs, zero social cookies).
```

*(Note: match each repo's exact emoji legend in its CONTRIBUTING.md before opening the PR; e.g. `📇` TypeScript/JS, `☁️` Cloud/Remote Service.)*

### PR Title & Body
- **PR Title:** `Add PipeDM (pipedm-mcp) - Ban-Safe Social DM CRM Remote MCP`
- **PR Body:**
  ```markdown
  Adds [PipeDM MCP](https://github.com/vinzify/pipedm-mcp) (`io.github.vinzify/pipedm-mcp`), a 24/7 Streamable HTTP Remote MCP server (`https://pipedm.com/mcp`) and zero-dependency Node 18+ `npx` stdio bridge for managing multi-social DM sales pipelines across Instagram, LinkedIn (+ Sales Navigator), WhatsApp Web, X, Messenger, and TikTok.

  - MIT licensed package + Official MCP Registry `server.json`
  - 11 tools, 3 resources, 3 prompts, 5 SHA-256 scoped permissions
  - Strictly human-in-the-loop (agents can only queue drafts; zero auto-DMs or social cookies)
  - Full docs at https://pipedm.com/agents
  ```

---

## 6. OpenAI GPT Store Custom Action (`https://pipedm.com/api/v1/openapi.json`)

- **Builder URL:** `https://chatgpt.com/gpts/editor`
- **GPT Name:** `PipeDM 24/7 DM Closer Copilot`
- **Description (182 / 300 chars):**
  `Manage your 6-inbox social DM sales pipeline (IG, LinkedIn, WhatsApp, X, Messenger, TikTok) 24/7 from ChatGPT. Triage overdue deals, spot hot link clicks, and queue human-approved DM drafts.`
- **OpenAPI Import URL:** `https://pipedm.com/api/v1/openapi.json`
- **Authentication:** `API Key` -> `Auth Type: Bearer` -> User enters their scoped `pdm_live_...` key from `https://pipedm.com/app#agents` (or personal GPT configured with workspace owner key).
- **Privacy Policy URL:** `https://pipedm.com/privacy`
- **Conversation Starters:**
  1. `Run my morning PipeDM briefing and highlight hot link clicks`
  2. `Queue follow-up drafts for my top 3 overdue LinkedIn deals`
  3. `Mint a tracked proposal link for Maya and draft a short check-in`
  4. `Summarize my active pipeline value and deals closest to closing`
- **System Instructions (Copy-Paste):**
  ```text
  You are the PipeDM 24/7 DM Closer Copilot. You help founders, setters, and agencies stay on top of social DM deals across Instagram, LinkedIn (+ Sales Navigator), WhatsApp Web, X, Messenger, and TikTok without ever risking account bans.

  Operating Rules:
  1. Always call getPipelineBriefing first when asked for a daily summary, triage, or priority list.
  2. Before drafting a reply for a lead, call getLeadDossier to read full notes, Smart Tracked Link clicks, and deal context.
  3. Keep DM drafts concise (2-3 natural human sentences), zero robotic hype, zero em-dashes, and never mention link click tracking creepily.
  4. Always remind the user that drafts are queued in https://pipedm.com/app#agents for 1-click human review and manual Send. Never ask for social passwords or cookies.
  5. Suggest realistic follow-up presets (+2d, +3d, tomorrow_9am) when calling queueDmDraft.
  ```

---

## 7. n8n Community Workflow Library (`https://n8n.io/workflows`)

- **Creator Portal:** Sign up / log in at `https://creators.n8n.io` (n8n Verified Creator Program) and import the two JSON files bundled in `mcp-package/n8n/`.

### Template 1: `n8n/pipedm-24-7-ai-followup-copilot.json`
- **Workflow Title:** `24/7 Social DM Follow-Up Copilot (Daily Pipeline Triage to Mobile Approval Queue)`
- **Categories:** `Sales`, `Marketing`, `AI`
- **Summary:**
  `Runs every morning at 8:00 AM with your PC off, pulls overdue follow-ups and 72h hot Smart Tracked Link clicks from PipeDM (/api/v1/briefing), deduplicates against pending drafts, builds crisp follow-up drafts (ready to wire into OpenAI/Claude or use out-of-the-box templates), and queues them via POST /api/v1/drafts so PipeDM pings your Slack, Discord, or Telegram for 1-tap human approval.`
- **Required Env / Credential:** `PIPEDM_API_KEY` (`leads:read`, `drafts:write`) from `https://pipedm.com/app#agents`.

### Template 2: `n8n/calcom-to-pipedm-auto-stage.json`
- **Workflow Title:** `Cal.com Booking to PipeDM Auto-Stage ("Call Booked" + Meeting Context Note)`
- **Categories:** `Sales`, `Productivity`, `CRM`
- **Summary:**
  `Automatically moves Instagram, LinkedIn, WhatsApp, X, Messenger, or TikTok prospects to "Call Booked" in PipeDM the second they schedule a Cal.com discovery call, and logs meeting details as a timestamped private lead note.`
- **Required Env / Credential:** Cal.com API credential + `PIPEDM_API_KEY` (`leads:write`, `notes:write`) from `https://pipedm.com/app#agents`.

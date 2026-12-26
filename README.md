<div align="center">

[![PipeDM Remote MCP score on Glama](https://glama.ai/mcp/servers/vinzify/pipedm-mcp/badges/score.svg)](https://glama.ai/mcp/servers/vinzify/pipedm-mcp)
[![PipeDM Hosted Connector score on Glama](https://glama.ai/mcp/connectors/com.pipedm/pipe-dm-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.pipedm/pipe-dm-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-vinzify-pipedm-mcp-51908a93/badge.svg)](https://www.tensorblock.co/mcp/servers/github-vinzify-pipedm-mcp-51908a93)
[![PipeDM - Ban-Safe Social DM CRM & 24/7 AI Draft Queue MCP on mcprush](https://mcprush.com/badge/pipedm-ban-safe-social-dm-crm-24-7-ai-draft-q-mcp/score.svg)](https://mcprush.com/to/pipedm-ban-safe-social-dm-crm-24-7-ai-draft-q-mcp?ref=badge)
[![M8ven Score](https://m8ven.ai/badge/mcp/vinzify-pipedm-mcp-kv6h6x?v=65bdf273b5d8021fe69209223a6d573b)](https://m8ven.ai/mcp/vinzify-pipedm-mcp-kv6h6x?s=readme)

<a href="https://pipedm.com/agents?utm_source=github&utm_medium=docs&utm_campaign=mcp_blitz&utm_content=readme_hero">
  <img src="./assets/pipedm-mcp-hero.png" alt="PipeDM Remote MCP — 24/7 Social DM CRM for AI Agents" width="100%" />
</a>

<br />
<br />

# PipeDM Remote MCP (`pipedm-mcp`)

**24/7 PC-off Model Context Protocol (MCP) server & zero-dependency `npx` stdio bridge for PipeDM.**  
Connect **Claude, Cursor, OpenAI Codex, ChatGPT, OpenClaw, and n8n** to your multi-social DM sales pipeline across **Instagram, LinkedIn (Messaging & Sales Navigator), WhatsApp Web, X, Messenger, and TikTok**.

<p>
  <a href="https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=PipeDM&connectorUrl=https%3A%2F%2Fpipedm.com%2Fmcp"><img src="https://img.shields.io/badge/Add_to-Claude-D97757?style=flat-square&logo=claude&logoColor=white" alt="Add PipeDM to Claude" /></a>
  <a href="https://pipedm.com/agents?utm_source=github&utm_medium=docs&utm_campaign=mcp_blitz&utm_content=readme_badge"><img src="https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-2554FF?style=flat-square" alt="MCP Streamable HTTP + stdio" /></a>
  <a href="#11-mcp-tools-reference"><img src="https://img.shields.io/badge/Tools-11%20Tools%20%C2%B7%203%20Resources%20%C2%B7%203%20Prompts-141413?style=flat-square" alt="11 Tools, 3 Resources, 3 Prompts" /></a>
  <a href="#human-in-the-loop-safety-guarantee"><img src="https://img.shields.io/badge/Safety-Zero%20Auto--DMs%20%C2%B7%20Human%20Send-0F766E?style=flat-square" alt="Zero Auto-DMs" /></a>
  <a href="https://chromewebstore.google.com/detail/jdbfncbaiccpnijakheekckikajkndhg"><img src="https://img.shields.io/badge/Chrome-Web%20Store-4A4945?style=flat-square" alt="Chrome Web Store" /></a>
  <a href="https://microsoftedge.microsoft.com/addons/detail/haolhdmbdjblddhldmpmmpeacbohlkpj"><img src="https://img.shields.io/badge/Edge-Add--ons-4A4945?style=flat-square" alt="Microsoft Edge Add-ons" /></a>
  <a href="https://mcpservers.org/servers/vinzify/pipedm-mcp"><img src="https://mcpservers.org/badge.svg" alt="Listed on mcpservers.org" height="20" /></a>
  <a href="https://github.com/Sagargupta16/awesome-mcp-servers"><img src="https://sagargupta.online/awesome-mcp-servers/badge.svg" alt="Listed in Awesome MCP Servers" height="20" /></a>
  <a href="https://serverdex.io/server/io-github-vinzify-pipedm-mcp?utm_source=badge"><img src="https://serverdex.io/brand/badge.svg" alt="Listed on Serverdex" height="20" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-66645E?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <a href="https://pipedm.com/app?utm_source=github&utm_medium=docs&utm_campaign=mcp_blitz&utm_content=readme_sandbox"><strong>Try Live Sandbox (No Login)</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://pipedm.com/agents?utm_source=github&utm_medium=docs&utm_campaign=mcp_blitz&utm_content=readme_docs"><strong>Interactive Setup Docs</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://youtu.be/_ZQBt116mk8"><strong>Watch 70s Demo</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://pipedm.com/api/v1/openapi.json"><strong>OpenAPI 3.1 Spec</strong></a>
</p>

</div>

---

## Live Endpoints

| Surface | URL |
| :--- | :--- |
| **Remote MCP (Streamable HTTP)** | `https://pipedm.com/mcp` |
| **Local Stdio Bridge (`npx`)** | `npx -y pipedm-mcp` *(Node.js 18+, zero npm dependencies)* |
| **REST API Base** | `https://pipedm.com/api/v1` |
| **OpenAPI 3.1 Spec (ChatGPT / n8n)** | `https://pipedm.com/api/v1/openapi.json` |
| **Scoped Key Generator & Draft Queue** | [`https://pipedm.com/app#agents`](https://pipedm.com/app#agents) |

---

## How 24/7 PC-Off Agent Triage Works

Most browser extensions stop working the moment your laptop lid closes. PipeDM syncs your passive 6-inbox browser sidebar to Cloudflare D1 in real time, exposing a 24/7 cloud Remote MCP server at `https://pipedm.com/mcp`.

```mermaid
flowchart LR
    A["6 Social DM Inboxes<br/>IG · LinkedIn & Sales Nav<br/>WA · X · FB · TikTok"] -->|Passive Sidebar Sync| B["PipeDM Cloud<br/>Cloudflare D1 + /mcp"]
    B <-->|Streamable HTTP or npx stdio| C["AI Agents 24/7<br/>Claude · Cursor · Codex<br/>ChatGPT · OpenClaw · n8n"]
    C -->|queue_dm_draft| D["403 Human-Only Gate<br/>Zero Auto-DMs"]
    D -->|1-Tap Slack / Discord / Telegram Ping| E["You Review & Tap Send<br/>pipedm.com/app#agents"]
```

Your AI agents can run morning triage, detect hot Smart Tracked Link clicks, log private deal notes, update pipeline stages, mint `https://pipedm.com/r/...` tracked links, and queue personalized DM reply drafts while you sleep. When a draft is queued, PipeDM pings your Slack, Discord, or Telegram with a 1-tap link so you review and send manually from your phone or desktop.

---

## Human-in-the-Loop Safety Guarantee

PipeDM is engineered to protect founder and agency social accounts from automated-behavior restrictions:

- **Zero Auto-DMs:** AI agents can ONLY queue drafts (`queue_dm_draft` / `POST /api/v1/drafts`) or dismiss obsolete drafts. Approving a draft is enforced server-side as strictly human-only; calling draft approval with an Agent API key returns `403 HUMAN_APPROVAL_REQUIRED`.
- **Zero Social Cookies or Passwords:** PipeDM never collects `li_at`, `sessionid`, passwords, or OAuth inbox tokens and never touches Instagram, LinkedIn, WhatsApp, X, Messenger, or TikTok APIs on your behalf.
- **Zero Background Scraping:** Neither the browser extension nor the Remote MCP server silently crawls profiles or sends automated GraphQL bursts.
- **Scoped, SHA-256 Hashed Keys:** Every `pdm_live_...` key is created exclusively by the workspace owner, hashed with SHA-256 at rest, scoped to explicit permissions, excluded from billing/admin routes, pausable/revocable in 1 click, and recorded in `agent_audit_log`.

---

## Quick Start (60 Seconds)

1. Open [`https://pipedm.com/app#agents`](https://pipedm.com/app#agents) as the workspace owner.
2. Click **Create Agent Key**, choose only the scopes your agent needs (for example `leads:read` + `drafts:write`), and copy your `pdm_live_...` token once.
3. Connect directly over **Streamable HTTP** (`https://pipedm.com/mcp`) or via the zero-dependency **`npx -y pipedm-mcp`** stdio bridge below.

Verify connectivity from your terminal:

```bash
curl -X POST https://pipedm.com/mcp \
  -H "Authorization: Bearer pdm_live_YOUR_SCOPED_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Client Setup Configs

### 1. Claude Desktop / Claude Connectors (Streamable HTTP)

**Claude.ai Custom Connector (Web & Mobile):**
- **Name:** `PipeDM`
- **Remote MCP Server URL:** `https://pipedm.com/mcp`
- **Header:** `Authorization: Bearer pdm_live_YOUR_SCOPED_KEY`

**Claude Desktop (`claude_desktop_config.json`) via Streamable HTTP:**

```json
{
  "mcpServers": {
    "pipedm": {
      "url": "https://pipedm.com/mcp",
      "headers": {
        "Authorization": "Bearer pdm_live_YOUR_SCOPED_KEY"
      }
    }
  }
}
```

### 2. Claude Code (`claude mcp add`)

```bash
claude mcp add --transport http pipedm https://pipedm.com/mcp \
  --header "Authorization: Bearer pdm_live_YOUR_SCOPED_KEY"
```

Verify installation inside Claude Code:

```bash
claude mcp list
```

### 3. Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "pipedm": {
      "url": "https://pipedm.com/mcp",
      "headers": {
        "Authorization": "Bearer pdm_live_YOUR_SCOPED_KEY"
      }
    }
  }
}
```

### 4. OpenAI Codex (`~/.codex/config.toml`) & ChatGPT Custom GPT

**OpenAI Codex CLI (Streamable HTTP):**

```toml
[mcp_servers.pipedm]
url = "https://pipedm.com/mcp"
bearer_token_env_var = "PIPEDM_API_KEY"
```

*(Export `export PIPEDM_API_KEY="pdm_live_YOUR_SCOPED_KEY"` in your shell profile, or use the `npx -y pipedm-mcp` stdio fallback below.)*

**ChatGPT Custom GPT Actions (Mobile iOS/Android 24/7):**
1. Open **Explore GPTs -> Create -> Configure -> Actions**.
2. Click **Import from URL** and paste: `https://pipedm.com/api/v1/openapi.json`
3. Set **Authentication -> API Key -> Auth Type: Bearer** and paste `pdm_live_YOUR_SCOPED_KEY`.
4. Set **Privacy Policy URL** to `https://pipedm.com/privacy`.
5. Ask from your phone: *"Run my PipeDM briefing and queue follow-up drafts for anyone who clicked my proposal link."*

### 5. OpenClaw

Connect OpenClaw directly to PipeDM's Remote MCP endpoint or REST API:

```json
{
  "mcpServers": {
    "pipedm": {
      "transport": "streamable-http",
      "url": "https://pipedm.com/mcp",
      "headers": {
        "Authorization": "Bearer pdm_live_YOUR_SCOPED_KEY"
      }
    }
  }
}
```

Or schedule an OpenClaw morning heartbeat against `GET https://pipedm.com/api/v1/briefing` and `POST https://pipedm.com/api/v1/drafts`.

### 6. Local Stdio Bridge (`npx -y pipedm-mcp`)

For any MCP host that only supports local `stdio` transport (Node.js 18+, zero npm dependencies):

```json
{
  "mcpServers": {
    "pipedm": {
      "command": "npx",
      "args": ["-y", "pipedm-mcp"],
      "env": {
        "PIPEDM_API_KEY": "pdm_live_YOUR_SCOPED_KEY"
      }
    }
  }
}
```

CLI options:

```bash
npx -y pipedm-mcp --help
npx -y pipedm-mcp --version
```

---

## 11 MCP Tools Reference

| # | Tool Name | Required Scope | Description |
|---|-----------|----------------|-------------|
| 1 | `get_pipeline_briefing` | `leads:read` | 1-call snapshot: active pipeline `$`, won `$`, overdue alarms, hot Smart Tracked Link clicks (72h), and pending drafts. |
| 2 | `list_leads` | `leads:read` | Filter tracked DM leads by `stage`, `platform` (`instagram`, `linkedin`, `whatsapp`, `x`, `messenger`, `tiktok`), `dueOnly`, `hotClicksOnly`, `query`, and `limit`. |
| 3 | `get_lead_dossier` | `leads:read` | Fetch complete lead profile, full private note history, Smart Tracked Links + click counts, and pending/past drafts by `leadId`. |
| 4 | `upsert_lead` | `leads:write` | Create a new DM lead or update an existing one remotely (`name`, `platform`, `handle`, `company`, `stage`, `dealValue`, `currency`, `followUpPreset`, `threadUrl`, `sourcePostTitle`, `note`). |
| 5 | `update_lead_stage` | `leads:write` | Move an existing `leadId` to a new `stage`, update `dealValue`, set a `followUpPreset` (`+3h`, `tomorrow_9am`, `+2d`, `+3d`, `next_monday`, `clear`, or ISO date), assign `ownerName`, or log a `note`. |
| 6 | `add_lead_note` | `notes:write` | Append a timestamped private note (`text`, max 1,000 chars) to a tracked `leadId`. |
| 7 | `create_smart_link` | `links:write` | Mint a bot-filtered `https://pipedm.com/r/...` Smart Tracked Link for any public `https://` `targetUrl` with optional `label` and `leadId` attribution. |
| 8 | `queue_dm_draft` | `drafts:write` | Queue a personalized DM reply `text` for a `leadId` with `reason`, optional `suggestedStage`, `suggestedFollowUpPreset`, `smartLinkUrl`, and `notify` (triggers Slack/Discord/Telegram 1-tap mobile ping). |
| 9 | `list_pending_drafts` | `leads:read` | List all pending agent-prepared DM drafts waiting for human review and manual Send. |
| 10 | `resolve_dm_draft` | `drafts:write` | Dismiss an obsolete pending draft (`action: "dismiss"`). Approving and sending drafts is strictly human-only in `/app` or the browser sidebar. |
| 11 | `get_agent_activity` | `leads:read` | Inspect recent 24/7 entries in the workspace `agent_audit_log` (`limit` 1-50). |

### MCP Resources (3)
- `pipedm://briefing` - Real-time pipeline totals, overdue follow-ups, hot clicks, and pending drafts (`application/json`).
- `pipedm://due-leads` - Leads needing a follow-up right now across all 6 social DM inboxes (`application/json`).
- `pipedm://pending-drafts` - Agent-prepared DM drafts waiting for 1-click human review (`application/json`).

### MCP Prompts (3)
- `morning_dm_triage` - Reviews overdue leads and hot Smart Link clicks and queues 3-5 human follow-up drafts (optional `tone` argument).
- `hot_click_followup` - Finds prospects who clicked a proposal or booking link recently without advancing and queues a low-pressure check-in.
- `agency_pipeline_digest` - Produces a concise mobile-friendly pipeline health brief.

---

## 5 Scoped Key Permissions

Generate least-privilege keys at [`https://pipedm.com/app#agents`](https://pipedm.com/app#agents):

| Scope | Grants Access To | Never Grants |
|-------|------------------|--------------|
| `leads:read` | `get_pipeline_briefing`, `list_leads`, `get_lead_dossier`, `list_pending_drafts`, `get_agent_activity`, and all 3 MCP resources | Mutations, billing, admin keys |
| `leads:write` | `upsert_lead`, `update_lead_stage` (`POST /api/v1/leads`, `PATCH /api/v1/leads/:id`) | Billing, workspace deletion, sending DMs |
| `notes:write` | `add_lead_note` (`POST /api/v1/leads/:id/notes`) and inline notes during `upsert_lead` | Stage changes or draft queuing |
| `links:write` | `create_smart_link` (`POST /api/v1/links`) | Private/internal URLs (SSRF-blocked) |
| `drafts:write` | `queue_dm_draft`, `resolve_dm_draft` (`dismiss` only) | Approving drafts or auto-sending DMs |

---

## Ready-to-Import n8n Workflows

Two production n8n workflow templates are bundled in `./n8n/`:

1. [`n8n/pipedm-24-7-ai-followup-copilot.json`](./n8n/pipedm-24-7-ai-followup-copilot.json) - Dual-trigger (daily 8:00 AM schedule + inbound webhook) multi-branch agentic DM ops engine: reads `GET /api/v1/briefing` and a Google Sheets opt-out/48h cooldown guard in parallel, iterates per lead (`SplitInBatches`), pulls each lead's full dossier (`GET /api/v1/leads/{id}`), classifies buyer intent with **OpenAI + Structured Output Parser** into 4 active tiers (**Hot** mints a bot-filtered Smart Link + drafts a closer DM + queues in PipeDM + pings Slack; **Warm** drafts a soft check-in; **Nurture** defers to `next_monday` via `PATCH /api/v1/leads/{id}`; **Skip** logs a guard note without spending draft tokens), appends every outcome back to Google Sheets, posts one consolidated morning Slack digest, and includes a secret-redacting Error Trigger. Uses native n8n `httpHeaderAuth` (`X-API-Key`).
2. [`n8n/calcom-to-pipedm-auto-stage.json`](./n8n/calcom-to-pipedm-auto-stage.json) - Handles the full Cal.com booking lifecycle (`BOOKING_CREATED`, `BOOKING_RESCHEDULED`, `BOOKING_CANCELLED`) with editable `Booking & Brand Voice Config`, native n8n `httpHeaderAuth` (`X-API-Key`), PipeDM staging into `booked` (`-2h` prep alarm) or `followup` cancellation recovery (`POST /api/v1/leads`), structured **OpenAI AI Pre-Call Lead Brief** + custom confirmation/recovery DM draft, note logging (`/api/v1/leads/{leadId}/notes`), bot-filtered Smart Links (`/api/v1/links`), human-approved DM drafts (`/api/v1/drafts`), Google Sheets `Booking Lifecycle Log`, urgency-routed Urgent Closer vs Standard Setter Slack alerts, and secret-redacting Error Trigger.

---

## Links & Support

- Developer Hub & Interactive Config Builder: [`https://pipedm.com/agents`](https://pipedm.com/agents)
- Live Cloud Web App & Sandbox (No Login): [`https://pipedm.com/app`](https://pipedm.com/app)
- 70s Product Demo Video: [`https://youtu.be/_ZQBt116mk8`](https://youtu.be/_ZQBt116mk8)
- Machine-Readable Product Context: [`https://pipedm.com/llms.txt`](https://pipedm.com/llms.txt)
- OpenAPI 3.1 Specification: [`https://pipedm.com/api/v1/openapi.json`](https://pipedm.com/api/v1/openapi.json)
- Privacy Policy: [`https://pipedm.com/privacy`](https://pipedm.com/privacy)
- Founder Contact: `vincenzo@vcreative.it`

MIT License - Copyright (c) 2026 Vincenzo Romeo / PipeDM.

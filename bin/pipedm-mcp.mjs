#!/usr/bin/env node
/**
 * PipeDM Stdio-to-Streamable-HTTP MCP Bridge (Zero Dependencies, Node 18+)
 *
 * Bridges local stdio MCP clients (Claude Desktop, Cursor, Codex, OpenCode,
 * Antigravity) to the 24/7 PipeDM Cloud Remote MCP server at https://pipedm.com/mcp.
 *
 * Human-in-the-loop safety guarantee:
 * PipeDM never auto-sends social DMs, never scrapes social accounts, and never
 * collects social passwords or session cookies. Agents manage pipeline metadata,
 * notes, Smart Tracked Links, and queue personalized drafts for manual human Send.
 *
 * Usage:
 *   PIPEDM_API_KEY="pdm_live_..." npx -y pipedm-mcp
 */

import readline from "node:readline";

const VERSION = "1.1.3";
const DEFAULT_ENDPOINT = "https://pipedm.com/mcp";
const DOCS_URL = "https://pipedm.com/agents";
const KEYS_URL = "https://pipedm.com/app#agents";

function printHelp() {
  process.stdout.write(
    [
      `pipedm-mcp v${VERSION}`,
      "Zero-dependency stdio bridge for the 24/7 PipeDM Remote MCP server.",
      "",
      "Usage:",
      '  PIPEDM_API_KEY="pdm_live_..." npx -y pipedm-mcp',
      "",
      "Options:",
      "  -h, --help            Show this help message and exit",
      "  -v, --version         Print package version and exit",
      "  --endpoint <url>      Override Remote MCP endpoint (default: https://pipedm.com/mcp)",
      "",
      "Environment Variables:",
      "  PIPEDM_API_KEY        Required. Scoped workspace key (pdm_live_...).",
      `                        Generate one at ${KEYS_URL}`,
      "  PIPEDM_MCP_URL        Optional. Custom Remote MCP endpoint URL.",
      "",
      "Direct Remote MCP (no local bridge required for HTTP-capable clients):",
      `  Endpoint: ${DEFAULT_ENDPOINT}`,
      "  Header:   Authorization: Bearer pdm_live_...",
      `  Docs:     ${DOCS_URL}`,
      "",
    ].join("\n")
  );
}

const args = process.argv.slice(2);
let cliEndpoint = "";

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "-h" || arg === "--help") {
    printHelp();
    process.exit(0);
  }
  if (arg === "-v" || arg === "--version") {
    process.stdout.write(`${VERSION}\n`);
    process.exit(0);
  }
  if (arg === "--endpoint" && args[i + 1]) {
    cliEndpoint = String(args[i + 1]).trim();
    i += 1;
    continue;
  }
  if (arg.startsWith("--endpoint=")) {
    cliEndpoint = arg.slice("--endpoint=".length).trim();
    continue;
  }
  process.stderr.write(`[pipedm-mcp] Unknown argument: ${arg}\nRun "pipedm-mcp --help" for usage.\n`);
  process.exit(2);
}

const ENDPOINT = String(cliEndpoint || process.env.PIPEDM_MCP_URL || DEFAULT_ENDPOINT).trim();
const API_KEY = String(process.env.PIPEDM_API_KEY || "").trim();

if (!API_KEY) {
  process.stderr.write(
    [
      "[pipedm-mcp] Missing PIPEDM_API_KEY environment variable.",
      `  1. Open ${KEYS_URL} (workspace owner required).`,
      '  2. Create a scoped "pdm_live_..." Agent API key (e.g. leads:read, drafts:write).',
      '  3. Pass it via env: PIPEDM_API_KEY="pdm_live_..." npx -y pipedm-mcp',
      `  Docs & setup configs: ${DOCS_URL}`,
      "",
    ].join("\n")
  );
  process.exit(1);
}

if (!API_KEY.startsWith("pdm_live_")) {
  process.stderr.write(
    `[pipedm-mcp] Warning: PIPEDM_API_KEY should start with "pdm_live_". Verify your scoped key at ${KEYS_URL}\n`
  );
}

try {
  const parsedUrl = new URL(ENDPOINT);
  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("Unsupported protocol");
  }
} catch {
  process.stderr.write(`[pipedm-mcp] Invalid endpoint URL: ${ENDPOINT}\n`);
  process.exit(1);
}

let sessionId = "";
let inFlight = 0;
let stdinClosed = false;

function writeLine(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function maybeExit() {
  if (stdinClosed && inFlight === 0) {
    process.exit(0);
  }
}

async function forwardRpc(reqObj) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
    "User-Agent": `pipedm-mcp/${VERSION}`,
  };
  if (sessionId) {
    headers["Mcp-Session-Id"] = sessionId;
  }

  const resp = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify(reqObj),
  });

  const nextSession = resp.headers.get("Mcp-Session-Id");
  if (nextSession) sessionId = nextSession;

  if (resp.status === 202 || resp.status === 204) return;

  const text = await resp.text();
  if (!resp.ok && !text) {
    if (reqObj && reqObj.id !== undefined) {
      writeLine({
        jsonrpc: "2.0",
        id: reqObj.id,
        error: {
          code: resp.status === 401 ? -32001 : -32000,
          message:
            resp.status === 401
              ? `Unauthorized (HTTP 401). Check your pdm_live_... key at ${KEYS_URL}`
              : `HTTP ${resp.status} from ${ENDPOINT}`,
        },
      });
    }
    return;
  }

  if (!text) return;
  process.stdout.write(`${text.replace(/\r?\n/g, " ")}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let reqObj = null;
  try {
    reqObj = JSON.parse(trimmed);
  } catch {
    writeLine({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
    return;
  }

  inFlight += 1;
  forwardRpc(reqObj)
    .catch((err) => {
      if (reqObj && reqObj.id !== undefined) {
        writeLine({
          jsonrpc: "2.0",
          id: reqObj.id,
          error: {
            code: -32000,
            message: `Network error reaching ${ENDPOINT}: ${String(err?.message || err)}`,
          },
        });
      }
    })
    .finally(() => {
      inFlight -= 1;
      maybeExit();
    });
});

rl.on("close", () => {
  stdinClosed = true;
  maybeExit();
});

process.on("SIGINT", () => process.exit(0));
process.on("SIGTERM", () => process.exit(0));

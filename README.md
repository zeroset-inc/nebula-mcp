# Nebula MCP Server

Generated MCP server for the Nebula TypeScript SDK.

Requires Node.js 20 or newer. HTTP and stdio transports support the stateless
MCP `2026-07-28` protocol and legacy MCP clients from the same entry point.

## Usage

```bash
export NEBULA_API_KEY="your_api_key_here"
npx -y @nebula-ai/mcp-server@latest
```

For Streamable HTTP:

```bash
npx -y @nebula-ai/mcp-server@latest --transport=http --port=3000
```

HTTP mode authenticates each request with `Authorization: Bearer ...`.
Environment credentials are used only for stdio mode.
Non-loopback deployments must allow their public host explicitly with
`--allowed-hostnames=mcp.example.com`. Browser callers also need
`--allowed-origin-hostnames=app.example.com`.

The server exposes:

- `search_docs`: search generated Nebula SDK operation docs.
- `execute`: run JavaScript against an authenticated `@nebula-ai/sdk` client.

The package also exports the generated hosted-memory tool contract from
`@nebula-ai/mcp-server/hosted-tools`. This keeps custom adapters aligned with
Nebula's hosted `add_memory` and `search_memories` wire schemas without enabling
those hosted-only handlers in Code Mode.

`execute` runs trusted user code in a terminated Worker by default for stdio/HTTP server usage. The Worker is a timeout boundary, not a security sandbox; only expose HTTP mode to trusted callers. Programmatic injected clients run in-process and are for trusted embedders.

Set `NEBULA_BASE_URL` to target a non-default API host.

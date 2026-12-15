# Step 02 — Designing Good MCP Tools

**Live MCP Endpoint:**  
https://learn-mcp-step-02.mehmoodqadir-tech.workers.dev/mcp

## 1. Project Overview

Step 02 develops a remote Notes Management MCP server for Stockroom. It provides four focused tools to create, list, retrieve, and delete notes.

The server uses Cloudflare Workers for execution and Cloudflare KV for persistent storage.

## 2. Technology Stack

- TypeScript
- MCP SDK v2 (`@modelcontextprotocol/server`)
- Zod 4 for input validation
- Cloudflare Workers
- Cloudflare KV
- `agents/mcp/server` for Streamable HTTP transport
- Vitest for automated testing

## 3. Architecture

The application follows a modular, service-oriented architecture.

- `config/` — Server configuration.
- `schemas/` — Zod input schemas.
- `types/` — Note type definitions.
- `services/notes/` — Notes business logic and KV operations.
- `tools/notes/` — Individual MCP tool implementations.
- `tools/register-tools.ts` — Tool registration.
- `server/` — MCP server creation.
- `index.ts` — Cloudflare Worker entry point.

A `NotesService` instance is created for each server instance and receives the Cloudflare KV binding through dependency injection.

This separation keeps business logic independent from MCP tool definitions and makes the application easier to test and extend.

## 4. Implemented MCP Tools

| Tool | Purpose | Annotation |
|---|---|---|
| `list_notes` | Retrieve all saved notes | Read-only |
| `get_note` | Retrieve a note by ID | Read-only |
| `create_note` | Create a new note | Non-destructive |
| `delete_note` | Delete a note by ID | Destructive |

Each tool includes:
- A descriptive name and title.
- A clear usage-oriented description.
- A dedicated Zod input schema where applicable.
- Appropriate MCP annotations.
- Human-readable text responses.
- Structured output through `structuredContent`.
- Recoverable error responses.

## 5. Input Validation

Zod validates incoming tool arguments.

- Note IDs must not be empty.
- Titles must contain 1–120 characters.
- Content must contain 1–10,000 characters.
- Inputs are trimmed before processing.

Invalid inputs are rejected before business logic executes.

## 6. Persistent Storage

Cloudflare KV is used instead of in-memory storage.

- Binding: `NOTES`
- Key format: `note:{id}`
- Each note contains `id`, `title`, `content`, `createdAt`, and `updatedAt`.

Notes remain available across Worker requests because they are stored in KV.

Cloudflare KV is eventually consistent, so recently written or deleted values may not become visible everywhere immediately.

## 7. Good Tool Design vs Bad Tool Design

A deliberately poorly designed tool, `manage_stuff`, is included separately in `bad-notes.tool.ts` for comparison. It is not registered with the MCP server.

The comparison is documented in:

`src/tools/notes/tool-design-comparison.md`

The good design uses four focused tools with clear descriptions, specific schemas, structured outputs, and appropriate annotations.

The bad design combines multiple operations into one vague tool with weak validation and unclear intent.

**Key learning:** Tool names help discovery, descriptions guide model selection, schemas enforce input constraints, and annotations communicate tool behavior.

## 8. Automated Testing

Commands executed:

- `npm run typecheck` — Passed.
- `npm test` — Passed.
- `npm run build` — Passed.

Final test results:

- Notes service unit tests: 4 passed.
- MCP CRUD integration test: 1 passed.
- Total: 5 tests passed.

## 9. Manual Verification

### Local testing
Connected the local Worker to MCP Inspector using Streamable HTTP.

Verified all four tools:
- Create note.
- List notes.
- Retrieve note by ID.
- Delete note.

### Production testing
Deployed the Worker and connected MCP Inspector to the live endpoint.

Successfully tested the complete CRUD workflow against the deployed Cloudflare KV storage.

**Deployment status:** Successful.

**Worker:** `learn-mcp-step-02`

**Live endpoint:**  
https://learn-mcp-step-02.mehmoodqadir-tech.workers.dev/mcp

## 10. AI Client Integration

Record actual integration status below:

- Claude: [Update after testing the Step 02 endpoint.]
- ChatGPT: [Update after testing, or state if unavailable/not tested.]

Do not mark an integration as successful without verifying the four Notes tools.

## 11. Security and Reliability

- No secrets or credentials are committed.
- Input validation is performed with Zod.
- Errors are returned in a recoverable format.
- Destructive operations are clearly identified.
- Persistent data is stored in Cloudflare KV.
- The bad example tool is not registered.

## 12. Final Reflection

1. I learned to design focused MCP tools with clear descriptions, strict schemas, and meaningful annotations.
2. I implemented persistent Notes CRUD operations using Cloudflare KV and verified them locally and in production.
3. I strengthened my understanding of modular architecture, structured tool outputs, validation, and reliable MCP application development.
4. Claude status Not tested — Free plan connector limit
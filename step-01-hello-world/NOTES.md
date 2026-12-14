# Step 01 — Hello World: Remote MCP Server

**Live MCP Endpoint:** https://learn-mcp-step-01.mehmoodqadir-tech.workers.dev/mcp

**Project:** Stockroom MCP Server  
**Deployment Platform:** Cloudflare Workers  
**Transport:** Streamable HTTP  
**Status:** Deployed and verified

## 1. Project Overview

This project implements a minimal remote Model Context Protocol (MCP) server for the fictional Stockroom business.

The server exposes two tools:

- `greet` — Generates a personalized greeting for a user.
- `get_time` — Returns the current date and time for a specified IANA timezone, defaulting to `Asia/Karachi`.

The server is deployed on Cloudflare Workers and is accessible through a public remote MCP endpoint.

## 2. Architecture and Design Decisions

I deliberately organized the application using a modular, product-oriented architecture rather than placing all functionality in a single entry-point file.

```text
src/
├── config/
│   └── server.config.ts
├── prompts/
├── resources/
├── schemas/
│   └── tool.schemas.ts
├── server/
│   └── create-server.ts
├── services/
│   └── time.service.ts
├── tools/
│   ├── greet.tool.ts
│   ├── get-time.tool.ts
│   └── register-tools.ts
├── types/
└── index.ts

test/
├── unit/
│   └── time.service.test.ts
└── index.test.ts
```

### Why this architecture?

- **Separation of concerns:** Tool definitions, validation schemas, business logic, configuration, and server initialization are separated.
- **Reusability:** Business logic can be tested independently of the MCP transport layer.
- **Maintainability:** Individual tools can be modified without unnecessarily changing the server entry point.
- **Extensibility:** The structure provides clear locations for adding future tools, resources, prompts, and shared types.
- **Product-oriented design:** This structure is intended to support the evolution of a small demonstration into a maintainable business-oriented MCP product.

## 3. Stateless Server Design

The MCP server is created through a factory function:

```ts
export function createServer(): McpServer {
  const server = new McpServer({
    name: SERVER_CONFIG.name,
    version: SERVER_CONFIG.version,
  });

  registerTools(server);

  return server;
}
```

The HTTP handler is created once at module level using the factory:

```ts
const handler = createMcpHandler(createServer);
```

This allows the handler to obtain a fresh MCP server instance for each request according to the factory-based integration.

### What if McpServer were created once at module level?

A shared server instance could retain request-specific or session-related mutable state across requests. Under concurrent requests, this could create state-isolation problems, unexpected interactions, or data leakage if the implementation stores request-specific information in shared state.

Using a factory avoids sharing the same server instance between independently handled requests. Persistent business data, when needed, should be stored in an appropriate external storage service rather than relying on module-level memory.

## 4. Input Validation and Error Handling

Zod schemas validate tool inputs.

- The greeting name is trimmed and must contain between 1 and 100 characters.
- The timezone is optional and must not be an empty string when supplied.
- Invalid IANA timezones are handled with an MCP tool error response rather than an unhandled failure.

The default timezone is `Asia/Karachi`.

## 5. Testing and Verification

The following checks were completed successfully:

| Check | Result |
|---|---|
| TypeScript typecheck | Passed |
| Automated unit tests | Passed |
| MCP integration test | Passed |
| Concurrent greeting requests (20) | Passed |
| Cloudflare build | Passed |
| Local MCP Inspector | Passed |
| Live MCP Inspector | Passed |
| Claude MCP integration | Passed |

**Automated test summary:** 5 tests passed.

The concurrency test sends 20 simultaneous `tools/call` requests with different names and verifies that every response contains the correct corresponding name.

### Manual verification

The deployed server was connected using MCP Inspector with Streamable HTTP.

Both tools were tested successfully against the live endpoint.

Claude was also connected to the remote Stockroom MCP server. The `greet` and `get_time` tools were invoked successfully, including timezone-specific requests.

## 6. Deployment

The application was built and deployed using the Cloudflare `cf` CLI.

Commands used:

```bash
npm run typecheck
npm test
npm run build
npm run deploy
```

**Live deployment:**

https://learn-mcp-step-01.mehmoodqadir-tech.workers.dev

**MCP endpoint:**

https://learn-mcp-step-01.mehmoodqadir-tech.workers.dev/mcp

## 7. Integration Status

- **MCP Inspector:** Successfully verified locally and against the deployed endpoint.
- **Claude:** Successfully connected and tested.
- **ChatGPT:** Deferred. ChatGPT integration was not tested during this submission phase due to time and account availability constraints. The remote MCP endpoint is available for a future connection attempt.

## 8. Key Learnings

Through this implementation, I gained practical experience with:

1. Building a remote MCP server using the MCP TypeScript SDK.
2. Registering tools with input validation.
3. Understanding factory-based server initialization.
4. Designing stateless request handling.
5. Testing concurrent MCP tool calls.
6. Using Cloudflare Workers for remote MCP deployment.
7. Connecting a deployed MCP server to an AI client.
8. Structuring an application for future product development.

## 9. Future Improvements

Potential future enhancements include:

- Adding MCP resources and prompts.
- Integrating persistent storage.
- Adding authentication and authorization where required.
- Expanding the toolset to support real Stockroom business workflows.
- Testing additional MCP-compatible clients, including ChatGPT.

---

**Reflection:** My primary focus in this step was not just making two tools work. I wanted to establish a clean, testable, stateless, and extensible foundation that can evolve into a practical business-oriented MCP application.
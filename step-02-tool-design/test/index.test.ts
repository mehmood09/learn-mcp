
import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";

const MCP_URL = "https://example.com/mcp";
const PROTOCOL_VERSION = "2026-07-28";

async function callTool(
  name: string,
  args: Record<string, unknown>,
  id: number,
) {
  const requestBody = {
    jsonrpc: "2.0",
    id,
    method: "tools/call",
    params: {
      name,
      arguments: args,
      _meta: {
        "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
        "io.modelcontextprotocol/clientInfo": {
          name: "Stockroom-Test-Client",
          version: "1.0.0",
        },
        "io.modelcontextprotocol/clientCapabilities": {},
      },
    },
  };

  const response = await exports.default.fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": PROTOCOL_VERSION,
      "Mcp-Method": "tools/call",
      "Mcp-Name": name,
    },
    body: JSON.stringify(requestBody),
  });

  expect(response.status).toBe(200);

  const responseText = await response.text();
  const contentType = response.headers.get("content-type") ?? "";

  let result: any;

  if (contentType.includes("text/event-stream")) {
    const dataLine = responseText
      .split("\n")
      .find((line) => line.startsWith("data:"));

    if (!dataLine) {
      throw new Error("MCP response did not contain an SSE data event.");
    }

    result = JSON.parse(dataLine.slice(5).trim());
  } else {
    result = JSON.parse(responseText);
  }

  if (result.error) {
    throw new Error(result.error.message);
  }

  return result.result;
}

describe("Stockroom Notes MCP Server", () => {
  it("supports complete Notes CRUD operations", async () => {
    // CREATE
    const created = await callTool(
      "create_note",
      {
        title: "Integration Test Note",
        content: "Testing Notes CRUD operations.",
      },
      1,
    );

    expect(created.isError).toBeFalsy();

    const note = created.structuredContent.note;

    expect(note.id).toBeTruthy();
    expect(note.title).toBe("Integration Test Note");

    // LIST
    const listed = await callTool("list_notes", {}, 2);

    expect(listed.isError).toBeFalsy();
    expect(listed.structuredContent.notes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: note.id }),
      ]),
    );

    // GET
    const retrieved = await callTool(
      "get_note",
      { id: note.id },
      3,
    );

    expect(retrieved.isError).toBeFalsy();
    expect(retrieved.structuredContent.note.content).toBe(
      "Testing Notes CRUD operations.",
    );

    // DELETE
    const deleted = await callTool(
      "delete_note",
      { id: note.id },
      4,
    );

    expect(deleted.isError).toBeFalsy();
    expect(deleted.structuredContent.success).toBe(true);

    // VERIFY DELETION
    const missing = await callTool(
      "get_note",
      { id: note.id },
      5,
    );

    expect(missing.isError).toBe(true);
  }, 20000);
});

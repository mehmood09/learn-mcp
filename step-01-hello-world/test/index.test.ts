
import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";

const MCP_URL = "https://example.com/mcp";
const PROTOCOL_VERSION = "2026-07-28";

async function callGreet(name: string, id: number): Promise<string> {
  const requestBody = {
    jsonrpc: "2.0",
    id,
    method: "tools/call",
    params: {
      name: "greet",
      arguments: { name },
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
      "Mcp-Name": "greet",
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

  return result.result.content
    .filter((item: { type: string }) => item.type === "text")
    .map((item: { text: string }) => item.text)
    .join("\n");
}

describe("Stockroom MCP Server", () => {
  it("handles 20 concurrent greet requests without mixing user data", async () => {
    const names = Array.from(
      { length: 20 },
      (_, index) => `TestUser-${index + 1}`,
    );

    const responses = await Promise.all(
      names.map((name, index) => callGreet(name, index + 1)),
    );

    responses.forEach((response, index) => {
      expect(response).toBe(
        `Hello ${names[index]}! Welcome to Stockroom MCP. How can I help you today?`,
      );
    });
  });
});

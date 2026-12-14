
import { greetInputSchema } from "../schemas/tool.schemas.js";

export const greetTool = {
  name: "greet",
  config: {
    title: "Greet User",
    description:
      "Generate a friendly and personalized greeting for a user by name.",
    inputSchema: greetInputSchema,
  },
  handler: async ({ name }: { name: string }) => {
    return {
      content: [
        {
          type: "text" as const,
          text: `Hello ${name}! Welcome to Stockroom MCP. How can I help you today?`,
        },
      ],
    };
  },
};

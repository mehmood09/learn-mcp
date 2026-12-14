
import { getTimeInputSchema } from "../schemas/tool.schemas.js";
import { getCurrentTime } from "../services/time.service.js";

export const getTimeTool = {
  name: "get_time",
  config: {
    title: "Get Current Time",
    description:
      "Get the current date and time for a specified timezone. Defaults to Asia/Karachi.",
    inputSchema: getTimeInputSchema,
  },
  handler: async ({ timezone }: { timezone?: string }) => {
    try {
      const result = getCurrentTime(timezone);

      return {
        content: [
          {
            type: "text" as const,
            text: `Current date and time in ${result.timezone}: ${result.currentTime}`,
          },
        ],
      };
    } catch {
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: `Invalid timezone: ${timezone}. Please provide a valid IANA timezone.`,
          },
        ],
      };
    }
  },
};

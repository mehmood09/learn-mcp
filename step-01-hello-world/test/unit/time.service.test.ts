
import { describe, expect, it } from "vitest";

import { getCurrentTime } from "../../src/services/time.service.js";

describe("Time Service", () => {
  it("should use Asia/Karachi as the default timezone", () => {
    const result = getCurrentTime();

    expect(result.timezone).toBe("Asia/Karachi");
    expect(result.currentTime).toBeTruthy();
  });

  it("should support a custom timezone", () => {
    const result = getCurrentTime("Europe/London");

    expect(result.timezone).toBe("Europe/London");
    expect(result.currentTime).toBeTruthy();
  });

  it("should support UTC timezone", () => {
    const result = getCurrentTime("UTC");

    expect(result.timezone).toBe("UTC");
    expect(result.currentTime).toBeTruthy();
  });

  it("should reject an invalid timezone", () => {
    expect(() => getCurrentTime("Invalid/Timezone")).toThrow(
      RangeError
    );
  });
});

import { describe, expect, it } from "vitest";
import { findModelForAction, validateInputRules, validateParams } from "@runapi.ai/mcp-core";
import { readContract } from "../src/data.js";

describe("Veo 3.1 embedded contract", () => {
  it("requires 8 seconds for Lite reference generation", () => {
    const contract = readContract();
    const info = findModelForAction("veo-3-1", "text_to_video", "veo-3.1-lite", contract);
    const action = contract.actions["veo-3-1/text-to-video"];

    expect(info).toBeDefined();
    expect(action).toBeDefined();

    for (const durationSeconds of [4, 6]) {
      const params = validateParams(info!.fields, {
        model: "veo-3.1-lite",
        prompt: "Keep the subject and composition",
        input_mode: "reference",
        aspect_ratio: "16:9",
        duration_seconds: durationSeconds,
        reference_image_urls: ["https://cdn.runapi.ai/public/samples/image.jpg"]
      });

      expect(validateInputRules(action!.rules ?? [], params))
        .toContain("must not include duration_seconds");
    }

    const validParams = validateParams(info!.fields, {
      model: "veo-3.1-lite",
      prompt: "Keep the subject and composition",
      input_mode: "reference",
      aspect_ratio: "16:9",
      duration_seconds: 8,
      reference_image_urls: ["https://cdn.runapi.ai/public/samples/image.jpg"]
    });

    expect(validateInputRules(action!.rules ?? [], validParams)).toBeUndefined();
  });
});

import { describe, expect, it } from "vitest";
import { allTools, enabledTools } from "../../src/tools/index.js";

describe("tool catalog", () => {
  it("exposes the full tool surface", () => {
    expect(allTools.length).toBeGreaterThanOrEqual(70);
  });

  it("offers slash-command tools only when allowed", () => {
    const names = (allowCommands: boolean) =>
      enabledTools({ allowCommands }).map((tool) => tool.name);
    const commandTools = names(true).filter((name) => !names(false).includes(name));
    expect(commandTools.sort()).toEqual(["mc_entity_run_command_as", "mc_run_command"]);
    expect(names(false)).toContain("mc_undo_last");
  });

  it("gives every tool a unique name", () => {
    const names = allTools.map((tool) => tool.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("names every tool mc_<domain>_<action>", () => {
    for (const tool of allTools) {
      expect(tool.name).toMatch(/^mc_[a-z]+(?:_[a-z]+)+$/);
    }
  });

  it("gives every tool a non-empty title and description", () => {
    for (const tool of allTools) {
      expect(tool.title.length, tool.name).toBeGreaterThan(0);
      expect(tool.description.length, tool.name).toBeGreaterThan(0);
    }
  });

  it("gives every tool an object input shape", () => {
    for (const tool of allTools) {
      expect(typeof tool.inputShape, tool.name).toBe("object");
    }
  });
});

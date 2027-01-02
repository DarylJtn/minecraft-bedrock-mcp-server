import { z } from "zod";
import { defineQueuedTool, type ToolDefinition } from "./tool-definition.js";

/** Undo for block changes, grouped into builds by the behavior pack. */
export const undoTools: readonly ToolDefinition[] = [
  defineQueuedTool({
    name: "mc_undo_begin",
    title: "Start an undoable build",
    description:
      "Call this once before the first block change of each build the user asks for. Every " +
      "block change after it belongs to this build until the next call, and mc_undo_last " +
      "reverses them together. Without it, changes are grouped by time instead.",
    inputShape: {
      name: z.string().min(1).max(100).describe("Short name for the build, e.g. 'stone bridge'."),
    },
  }),
  defineQueuedTool({
    name: "mc_undo_list",
    title: "List undoable builds",
    description: "Lists the builds that can still be undone, newest first. At most 20 are kept.",
    inputShape: {},
    annotations: { readOnlyHint: true },
  }),
  defineQueuedTool({
    name: "mc_undo_last",
    title: "Undo the latest build",
    description:
      "Puts the blocks and container contents of the latest build's areas back as they were " +
      "before it. Call again to undo the one before. If blocks there have changed since, it " +
      "changes nothing and returns undone=false with changed_since and example locations: " +
      "tell the user, and only repeat with force=true if they agree to lose those changes. " +
      "Does not reverse entities, players, time, weather or slash commands.",
    inputShape: {
      force: z
        .boolean()
        .optional()
        .describe("Undo even though the area has changed since. Only with the user's agreement."),
    },
    annotations: { destructiveHint: true },
  }),
];

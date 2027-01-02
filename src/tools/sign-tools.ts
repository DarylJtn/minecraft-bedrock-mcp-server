import { z } from "zod";
import { DimensionSchema, Vector3Schema } from "./common-schemas.js";
import { defineQueuedTool, type ToolDefinition } from "./tool-definition.js";

const COLORS = [
  "white",
  "light_gray",
  "gray",
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "lime",
  "green",
  "cyan",
  "light_blue",
  "blue",
  "purple",
  "magenta",
  "pink",
] as const;

/** Sign text: the game's own wall, standing and hanging signs. */
export const signTools: readonly ToolDefinition[] = [
  defineQueuedTool({
    name: "mc_sign_set_text",
    title: "Write on a sign",
    description:
      "Replaces the text on one side of a sign that is already placed, and returns what both " +
      "sides now say. Works on the game's own wall, standing and hanging signs, not on add-on " +
      "blocks that only look like signs. Can be undone with mc_undo_last. If the chunk is not " +
      "loaded, use mc_area_keep_loaded first.",
    inputShape: {
      dimension: DimensionSchema,
      location: Vector3Schema,
      text: z
        .string()
        .max(512)
        .describe(
          "Use \\n for line breaks; an empty string clears the side. At most 512 bytes, where " +
            "accented letters and symbols count as 2 to 4. A sign only has room to show a few " +
            "short lines, so keep well below that.",
        ),
      side: z.enum(["front", "back"]).optional().describe("Defaults to front."),
      color: z
        .enum(COLORS)
        .optional()
        .describe("Dye for this side's text. Omit to keep the current colour."),
      waxed: z
        .boolean()
        .optional()
        .describe("true stops players editing the sign. Omit to leave it as it is."),
    },
    annotations: { idempotentHint: true },
  }),
  defineQueuedTool({
    name: "mc_sign_get_text",
    title: "Read a sign",
    description:
      "Returns the text and dye colour on the front and back of a sign, and whether it is waxed. " +
      "color is null if that side was never dyed.",
    inputShape: { dimension: DimensionSchema, location: Vector3Schema },
    annotations: { readOnlyHint: true },
  }),
];

import { z } from "zod";
import { DimensionSchema, Vector3Schema } from "./common-schemas.js";
import { defineQueuedTool, type ToolDefinition } from "./tool-definition.js";

const NameSchema = z.string().min(1).max(100);

/** Keeps chunks loaded while an agent works there, with no player nearby. */
export const areaTools: readonly ToolDefinition[] = [
  defineQueuedTool({
    name: "mc_area_keep_loaded",
    title: "Keep an area loaded",
    description:
      "Loads an area and keeps it loaded with no player nearby, so it can be read, built in " +
      "and undone. Call it before working somewhere players may not be, covering the whole " +
      "site, and mc_area_release when finished. Wait for fully_loaded=true before reading or " +
      "building; if it is false, check again with mc_area_list. Redstone, crops and mobs there " +
      "keep running, so keep it small. Each area is released when its timer runs out, and all " +
      "are when the server restarts. To work for longer, call this again with the same name and " +
      "corners to restart the timer. Land nobody has visited is generated.",
    inputShape: {
      name: NameSchema.describe("Short name for the area, e.g. 'hospital'."),
      dimension: DimensionSchema,
      from: Vector3Schema.describe("One corner. The full height is always loaded; y is ignored."),
      to: Vector3Schema.describe("The opposite corner."),
      minutes: z
        .number()
        .min(1)
        .max(120)
        .optional()
        .describe("How long to keep it loaded. Defaults to 30."),
    },
  }),
  defineQueuedTool({
    name: "mc_area_list",
    title: "List areas kept loaded",
    description:
      "Lists the areas kept loaded by mc_area_keep_loaded, whether each is fully loaded, its minutes left, and " +
      "how many chunks are used and allowed.",
    inputShape: {},
    annotations: { readOnlyHint: true },
  }),
  defineQueuedTool({
    name: "mc_area_release",
    title: "Stop keeping an area loaded",
    description:
      "Lets an area unload again once no player is near. Changes no blocks. Only release areas " +
      "you started: another agent may be using the others.",
    inputShape: { name: NameSchema },
  }),
];

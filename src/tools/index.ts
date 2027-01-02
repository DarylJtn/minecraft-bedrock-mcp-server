import { areaTools } from "./area-tools.js";
import { blockTools } from "./block-tools.js";
import { commandTools } from "./command-tools.js";
import { effectTools } from "./effect-tools.js";
import { entityTools } from "./entity-tools.js";
import { eventTools } from "./event-tools.js";
import { inventoryTools } from "./inventory-tools.js";
import { playerTools } from "./player-tools.js";
import { propertyTools } from "./property-tools.js";
import { scoreboardTools } from "./scoreboard-tools.js";
import { serverTools } from "./server-tools.js";
import { signTools } from "./sign-tools.js";
import { structureFileTools } from "./structure-file-tools.js";
import { structureTools } from "./structure-tools.js";
import type { ToolDefinition } from "./tool-definition.js";
import { undoTools } from "./undo-tools.js";
import { worldTools } from "./world-tools.js";

/** Every MCP tool the server exposes, assembled from the per-domain modules. */
export const allTools: readonly ToolDefinition[] = [
  ...worldTools,
  ...blockTools,
  ...structureTools,
  ...structureFileTools,
  ...entityTools,
  ...playerTools,
  ...inventoryTools,
  ...scoreboardTools,
  ...propertyTools,
  ...effectTools,
  ...eventTools,
  ...commandTools,
  ...serverTools,
  ...undoTools,
  ...areaTools,
  ...signTools,
];

/** Tools that run arbitrary slash commands, whose effects cannot be undone. */
const COMMAND_TOOL_NAMES: readonly string[] = ["mc_run_command", "mc_entity_run_command_as"];

/** The tools to offer clients; slash-command tools only when explicitly allowed. */
export function enabledTools(options: {
  readonly allowCommands: boolean;
}): readonly ToolDefinition[] {
  if (options.allowCommands) return allTools;
  return allTools.filter((tool) => !COMMAND_TOOL_NAMES.includes(tool.name));
}

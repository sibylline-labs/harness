/**
 * The architecture rules for this repository. It is a template of skills, rules and agents with
 * a few local scripts: it deploys nothing, so it owns no domain object and no store.
 */
import { defineArchetype, defineEstate } from "@sibylline-labs/pragma";

export const Template = defineArchetype("Template", {
  summary: "Skills, rules and local scripts. It deploys nothing, so it owns no domain object and no store.",
  graph: { owns: "none" },
  overrides: { mode: "deny" },
});

export default defineEstate({ name: "harness", archetypes: [Template] });

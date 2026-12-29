/** How `eris` runs this repo. `eris` reads it as text, so every value is a literal. Architecture is in `pragma.ts`. */
export default {
  kind: "root",
  service: "harness",
  repo: { github: "harness" },
  discover: { language: "typescript", paths: ["scripts"] },
  ci: {
    local: {
      command: "bun run ci",
    },
  },
};

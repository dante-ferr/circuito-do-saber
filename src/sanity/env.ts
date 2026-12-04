export const apiVersion = process.env.SANITY_STUDIO_API_VERSION || "2024-10-01";

// Project ID and dataset are public identifiers (they are embedded in every
// client bundle). The defaults point to the project's public dataset so the
// site renders out of the box; override them via environment variables to use
// another Sanity project.
const DEFAULT_PROJECT_ID = "ysnniglp";
const DEFAULT_DATASET = "production";

export const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.NEXT_PUBLIC_DATASET ||
  DEFAULT_DATASET;

export const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.NEXT_PUBLIC_PROJECT_ID ||
  DEFAULT_PROJECT_ID;

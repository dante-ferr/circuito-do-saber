import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

const config = {
  projectId,
  dataset,
  apiVersion,
  // requestMiddleware: (req: any) => {
  //   req.headers["Cache-Control"] = "stale-while-revalidate, max-age=3600"; // Cache for 1 hour, but update in the background
  //   return req;
  // },
  useCdn: true,
};

const standardClient = createClient({
  ...config,

  perspective: "published",
});

/**
 * Runs a Sanity query and returns `fallback` if the request fails (project
 * removed, dataset private, no network...), so pages render with empty
 * content instead of crashing.
 */
async function safeFetch<T>(
  query: string,
  params: Record<string, unknown>,
  fallback: T,
  options: Record<string, unknown> = {}
): Promise<T> {
  try {
    const result = await standardClient.fetch<T>(query, params, options);
    return result ?? fallback;
  } catch (error) {
    console.warn(
      `[sanity] query failed, using fallback content: ${(error as Error).message}`
    );
    return fallback;
  }
}

export { standardClient, safeFetch };

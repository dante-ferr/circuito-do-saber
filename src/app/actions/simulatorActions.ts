import Simulator from "../types/Simulator";
import { safeFetch } from "@/sanity/client";

export async function fetchSimulators(): Promise<Simulator[]> {
  const query = `*[_type == "simulator"]{
      title,
      url,
      description,
      image,
    }`;

  const simulators = await safeFetch<Simulator[]>(query, {}, [], {
    cache: "no-store",
  });

  return simulators;
}

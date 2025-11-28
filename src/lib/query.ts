"use client";

import { useSearchParams } from "next/navigation";

export const useQuery = (keys: string[]) => {
  const searchParams = useSearchParams();

  // Handle the case where searchParams might be null
  if (!searchParams) {
    return {} as Record<string, string | undefined>;
  }

  return keys.reduce(
    (acc, key) => {
      acc[key] = searchParams.get(key) || undefined;
      return acc;
    },
    {} as Record<string, string | undefined>,
  );
};

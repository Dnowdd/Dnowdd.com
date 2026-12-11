import { unstable_cache } from "next/cache";

export type ReadingStats = {
  readCount: number | null;
  profileUrl: string | null;
};

async function fetchReadCount(): Promise<number> {
  const baseUrl = process.env.TRAPICHE_BASE_URL;
  const apiKey = process.env.TRAPICHE_API_KEY;
  if (!baseUrl || !apiKey) throw new Error("Trapiche env vars are not set");

  const response = await fetch(
    `${baseUrl}/api/v1/shelf?status=READ&per_page=1`,
    { headers: { Authorization: `Bearer ${apiKey}` }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`Trapiche responded ${response.status}`);

  const { pagination } = (await response.json()) as {
    pagination: { totalItems: number };
  };
  return pagination.totalItems;
}

const cachedReadCount = unstable_cache(
  fetchReadCount,
  ["trapiche-read-count"],
  {
    revalidate: 60 * 60 * 6,
  },
);

export async function getReadingStats(): Promise<ReadingStats> {
  const profileUrl = process.env.TRAPICHE_PROFILE_URL ?? null;
  try {
    return { readCount: await cachedReadCount(), profileUrl };
  } catch {
    return { readCount: null, profileUrl };
  }
}

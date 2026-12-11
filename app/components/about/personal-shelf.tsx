import { getGithubStats } from "@/lib/github";
import { getReadingStats } from "@/lib/trapiche";
import { Bookshelf } from "./bookshelf";
import { GithubCard } from "./github-card";

export async function PersonalShelf() {
  const [stats, reading] = await Promise.all([
    getGithubStats(),
    getReadingStats(),
  ]);

  return (
    <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Bookshelf {...reading} />
      {stats && <GithubCard stats={stats} />}
    </div>
  );
}

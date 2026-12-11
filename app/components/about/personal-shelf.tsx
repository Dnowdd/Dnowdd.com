import { getGithubStats } from "@/lib/github";
import { getBookshelf } from "@/lib/trapiche";
import { Bookshelf } from "./bookshelf";
import { GithubCard } from "./github-card";

export async function PersonalShelf() {
  const [stats, bookshelf] = await Promise.all([
    getGithubStats(),
    getBookshelf(),
  ]);

  return (
    <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Bookshelf {...bookshelf} />
      {stats && <GithubCard stats={stats} />}
    </div>
  );
}

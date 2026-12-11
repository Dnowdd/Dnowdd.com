import { unstable_cache } from "next/cache";

export type Book = { title: string; image: string };

export type Bookshelf = { books: Book[]; profileUrl: string | null };

type ShelfResponse = {
  data: {
    book: {
      id: string;
      source: "open_library" | "google_books" | "reader";
      title: string;
      coverUrl?: string | null;
    };
  }[];
};

const googleCover = (id: string) =>
  `https://books.google.com/books/content?id=${encodeURIComponent(id)}&printsec=frontcover&img=1&zoom=1`;

async function fetchReadBooks(): Promise<Book[]> {
  const baseUrl = process.env.TRAPICHE_BASE_URL;
  const apiKey = process.env.TRAPICHE_API_KEY;
  if (!baseUrl || !apiKey) throw new Error("Trapiche env vars are not set");

  const response = await fetch(
    `${baseUrl}/api/v1/shelf?status=READ&sort=updated&per_page=100`,
    { headers: { Authorization: `Bearer ${apiKey}` }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`Trapiche responded ${response.status}`);

  const { data } = (await response.json()) as ShelfResponse;
  return data.flatMap(({ book }) => {
    const image =
      book.coverUrl ??
      (book.source === "google_books" ? googleCover(book.id) : null);
    return image ? [{ title: book.title, image }] : [];
  });
}

const cachedReadBooks = unstable_cache(fetchReadBooks, ["trapiche-read"], {
  revalidate: 60 * 60 * 6,
});

export async function getBookshelf(): Promise<Bookshelf> {
  const profileUrl = process.env.TRAPICHE_PROFILE_URL ?? null;
  try {
    return { books: await cachedReadBooks(), profileUrl };
  } catch {
    return { books: [], profileUrl };
  }
}

/** @jsx h */

import { h } from "preact";
import { useState } from "preact/hooks";

// Demo content for the library dashboard. Replace this with the books API once
// the Django endpoint is available.
const demoBooks = [
  {
    id: 1,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publishedBy: "T. Egerton",
    year: "1813",
    cover: "from-[#e8b992] via-[#f3dfc7] to-[#d98f71]",
    accent: "text-[#58382c]",
    mark: "P&P",
  },
  {
    id: 2,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publishedBy: "Charles Scribner's Sons",
    year: "1925",
    cover: "from-[#d3c4a6] via-[#eee2c9] to-[#b98567]",
    accent: "text-[#4f392d]",
    mark: "G",
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publishedBy: "George Allen & Unwin",
    year: "1937",
    cover: "from-[#d9c18c] via-[#f1e4bf] to-[#c79558]",
    accent: "text-[#57412b]",
    mark: "H",
  },
  {
    id: 4,
    title: "Little Women",
    author: "Louisa May Alcott",
    publishedBy: "Roberts Brothers",
    year: "1868",
    cover: "from-[#d8aa9a] via-[#f1d9ca] to-[#bd7865]",
    accent: "text-[#59382e]",
    mark: "L W",
  },
  {
    id: 5,
    title: "Frankenstein",
    author: "Mary Shelley",
    publishedBy: "Lackington, Hughes, Harding, Mavor & Jones",
    year: "1818",
    cover: "from-[#b7aaa0] via-[#e2d8ca] to-[#97857b]",
    accent: "text-[#3f3531]",
    mark: "F",
  },
  {
    id: 6,
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    publishedBy: "George Newnes",
    year: "1892",
    cover: "from-[#e5c276] via-[#f4e5bd] to-[#d29454]",
    accent: "text-[#5b4227]",
    mark: "SH",
  },
];

function BookTile({ book }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#e8e1d5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#293b30]/10">
      <div className={`relative mx-3 mt-3 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${book.cover} p-5`}>
        <div className="absolute inset-3 rounded-lg border border-current/15" />
        <div className={`relative flex h-full w-full flex-col items-center justify-center text-center ${book.accent}`}>
          <span className="text-[9px] font-semibold tracking-[0.25em] uppercase opacity-60">
            MrBook · Classics
          </span>
          <span className="mt-5 font-serif text-5xl font-bold tracking-tight sm:text-6xl">
            {book.mark}
          </span>
          <span className="mt-4 max-w-[12rem] font-serif text-base font-semibold leading-tight sm:text-lg">
            {book.title}
          </span>
          <span className="mt-2 text-xs opacity-70">{book.author}</span>
        </div>
      </div>

      <div className="p-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate font-semibold text-[#302d2a]">{book.title}</h2>
            <p className="mt-1 truncate text-sm text-[#7b746e]">{book.author}</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#f4f0e9] px-2.5 py-1 text-xs text-[#776e66]">
            {book.year}
          </span>
        </div>
        <p className="mt-3 truncate border-t border-[#eee9df] pt-3 text-xs text-[#8b8178]">{book.publishedBy}</p>
      </div>
    </article>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const books = demoBooks.filter((book) =>
    `${book.title} ${book.author} ${book.publishedBy}`
      .toLowerCase()
      .includes(normalizedSearch),
  );

  return (
    <section className="min-h-full bg-[#f7f5f0] px-5 py-8 text-[#302d2a] sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#e9e2d8] bg-[#fffefa] px-6 py-8 shadow-sm sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-[#d89a7d]/20" />
          <div className="pointer-events-none absolute -right-2 -top-14 h-52 w-52 rounded-full border border-[#d89a7d]/20" />
          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#aa5c42] uppercase">YOUR PERSONAL LIBRARY</p>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#302d2a] sm:text-5xl">
              A home for every story.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#77716b] sm:text-base">
              Keep your collection close, discover old favorites, and make room for what’s next.
            </p>
          </div>
          <a
            href="/admin/main/book/add/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#b85f43] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-[#9f4e36] focus:outline-none focus:ring-2 focus:ring-[#d89a7d] focus:ring-offset-2 focus:ring-offset-white"
          >
            <span aria-hidden="true" className="text-xl leading-none">+</span>
            Add a book
          </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#e8e1d5] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-[#f7f5f0] px-4 py-3 focus-within:ring-2 focus-within:ring-[#d89a7d]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-slate-500">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <input
              type="search"
              value={search}
              onInput={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search by title, author, or publisher"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#302d2a] outline-none placeholder:text-[#99918a]"
              aria-label="Search your books"
            />
          </label>
          <div className="flex items-center gap-3 px-1 text-sm text-[#778078]" aria-live="polite">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e6df] font-semibold text-[#a6533c]">{books.length}</span>
            <span>{books.length === 1 ? "book" : "books"} in this collection</span>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#91877d] uppercase">The bookshelf</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#302d2a] sm:text-3xl">Your collection</h2>
          </div>
          <span className="rounded-full border border-[#e5d9cd] px-3 py-1.5 text-xs font-medium text-[#82786f]">Sample books</span>
        </div>

        {books.length ? (
          <div className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {books.map((book) => <BookTile key={book.id} book={book} />)}
          </div>
        ) : (
          <div className="my-6 rounded-2xl border border-dashed border-[#ded3c8] bg-white/60 px-5 py-16 text-center">
            <h2 className="font-serif text-xl font-semibold">No books match that search</h2>
            <p className="mt-2 text-sm text-[#778078]">Try another title, author, or publisher.</p>
          </div>
        )}

        <p className="border-t border-[#dedbd2] py-5 text-xs leading-5 text-[#858b82]">
          These sample titles are for the screen preview. The Django book API is not connected yet.
        </p>
      </div>
    </section>
  );
}

/** @jsx h */

import { h } from "preact";
import { useState } from "preact/hooks";

const initialBooks = [
  {
    id: 1,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publisher: "T. Egerton",
    year: "1813",
    mark: "P&P",
    cover: "from-[#e8b992] via-[#f3dfc7] to-[#d98f71]",
    ink: "text-[#58382c]",
    status: "Finished",
  },
  {
    id: 2,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publisher: "Charles Scribner's Sons",
    year: "1925",
    mark: "G",
    cover: "from-[#d3c4a6] via-[#eee2c9] to-[#b98567]",
    ink: "text-[#4f392d]",
    status: "Reading",
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publisher: "George Allen & Unwin",
    year: "1937",
    mark: "H",
    cover: "from-[#d9c18c] via-[#f1e4bf] to-[#c79558]",
    ink: "text-[#57412b]",
    status: "Want to read",
  },
  {
    id: 4,
    title: "Little Women",
    author: "Louisa May Alcott",
    publisher: "Roberts Brothers",
    year: "1868",
    mark: "L W",
    cover: "from-[#d8aa9a] via-[#f1d9ca] to-[#bd7865]",
    ink: "text-[#59382e]",
    status: "Reading",
  },
  {
    id: 5,
    title: "Frankenstein",
    author: "Mary Shelley",
    publisher: "Lackington, Hughes & Co.",
    year: "1818",
    mark: "F",
    cover: "from-[#b7aaa0] via-[#e2d8ca] to-[#97857b]",
    ink: "text-[#3f3531]",
    status: "Want to read",
  },
  {
    id: 6,
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    publisher: "George Newnes",
    year: "1892",
    mark: "SH",
    cover: "from-[#e5c276] via-[#f4e5bd] to-[#d29454]",
    ink: "text-[#5b4227]",
    status: "Finished",
  },
];

const shelves = ["All books", "Want to read", "Reading", "Finished"];

const statusStyles = {
  "Want to read": "bg-[#f4ead7] text-[#80613b]",
  Reading: "bg-[#f3e2dc] text-[#a6533c]",
  Finished: "bg-[#ece9e3] text-[#666159]",
};

function LibraryBook({ book, onStatusChange }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#e9e2d8] bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4b3d32]/10">
      <div className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${book.cover} p-5`}>
        <div className="absolute inset-3 rounded-lg border border-current/15" />
        <div className={`relative flex h-full w-full flex-col items-center justify-center text-center ${book.ink}`}>
          <span className="text-[9px] font-semibold tracking-[0.22em] uppercase opacity-60">MrBook · Classics</span>
          <span className="mt-5 font-serif text-5xl font-bold tracking-tight sm:text-6xl">{book.mark}</span>
          <span className="mt-4 max-w-[12rem] font-serif text-base font-semibold leading-tight sm:text-lg">{book.title}</span>
          <span className="mt-2 text-xs opacity-70">{book.author}</span>
        </div>
      </div>

      <div className="px-1 pb-1 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="truncate font-semibold text-[#302d2a]">{book.title}</h2>
            <p className="mt-1 truncate text-sm text-[#7b746e]">{book.author}</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#f4f0e9] px-2.5 py-1 text-xs text-[#776e66]">{book.year}</span>
        </div>

        <p className="mt-3 truncate border-t border-[#eee9df] pt-3 text-xs text-[#8b8178]">{book.publisher}</p>
        <label className="mt-3 block">
          <span className="sr-only">Reading status for {book.title}</span>
          <select
            value={book.status}
            onChange={(event) => onStatusChange(book.id, event.currentTarget.value)}
            className={`w-full cursor-pointer rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ring-1 ring-inset ring-black/5 ${statusStyles[book.status]}`}
          >
            {shelves.slice(1).map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </label>
      </div>
    </article>
  );
}

export default function Books() {
  const [books, setBooks] = useState(initialBooks);
  const [activeShelf, setActiveShelf] = useState("All books");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  const visibleBooks = books.filter((book) => {
    const matchesShelf = activeShelf === "All books" || book.status === activeShelf;
    const matchesQuery = `${book.title} ${book.author} ${book.publisher}`.toLowerCase().includes(query);
    return matchesShelf && matchesQuery;
  });

  function updateStatus(bookId, status) {
    setBooks((currentBooks) => currentBooks.map((book) =>
      book.id === bookId ? { ...book, status } : book,
    ));
  }

  function shelfCount(shelf) {
    return shelf === "All books" ? books.length : books.filter((book) => book.status === shelf).length;
  }

  return (
    <section className="min-h-full bg-[#f7f5f0] px-5 py-8 text-[#302d2a] sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#aa5c42] uppercase">Your reading space</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">Your library</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#77716b] sm:text-base">Keep track of what you’ve read and what you’d like to read next.</p>
          </div>
          <a href="/admin/main/book/add/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b85f43] px-5 py-3 font-semibold text-white transition hover:bg-[#9f4e36] focus:outline-none focus:ring-2 focus:ring-[#d89a7d] focus:ring-offset-2">
            <span aria-hidden="true" className="text-xl leading-none">+</span> Add a book
          </a>
        </div>

        <div className="mt-8 rounded-2xl border border-[#e9e2d8] bg-white p-4 shadow-sm sm:p-5">
          <label className="flex items-center gap-3 rounded-xl bg-[#f7f5f0] px-4 py-3 focus-within:ring-2 focus-within:ring-[#d89a7d]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-[#91877d]">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <input type="search" value={search} onInput={(event) => setSearch(event.currentTarget.value)} placeholder="Search your library" aria-label="Search your library" className="min-w-0 flex-1 bg-transparent text-sm text-[#302d2a] outline-none placeholder:text-[#99918a]" />
          </label>

          <div className="mt-5 flex gap-2 overflow-x-auto border-b border-[#eee9df] pb-3" role="tablist" aria-label="Filter books by reading status">
            {shelves.map((shelf) => (
              <button
                key={shelf}
                type="button"
                role="tab"
                aria-selected={activeShelf === shelf}
                onClick={() => setActiveShelf(shelf)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${activeShelf === shelf ? "bg-[#302d2a] text-white" : "bg-[#f7f5f0] text-[#6f6963] hover:bg-[#eee9df]"}`}
              >
                {shelf}<span className={activeShelf === shelf ? "text-white/70" : "text-[#a0988f]"}>{shelfCount(shelf)}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold">{activeShelf}</h2>
            <p className="text-sm text-[#827a72]" aria-live="polite">{visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}</p>
          </div>
        </div>

        {visibleBooks.length ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {visibleBooks.map((book) => <LibraryBook key={book.id} book={book} onStatusChange={updateStatus} />)}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-[#ded3c8] bg-white/60 px-5 py-16 text-center">
            <h2 className="font-serif text-xl font-semibold">No books here yet</h2>
            <p className="mt-2 text-sm text-[#77716b]">Try another shelf or search term.</p>
          </div>
        )}

        <p className="mt-6 border-t border-[#e5ded4] py-5 text-xs leading-5 text-[#8b8178]">Demo books and reading statuses are stored in this page only until the API is connected.</p>
      </div>
    </section>
  );
}

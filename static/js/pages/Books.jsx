/** @jsx h */

import { h } from "preact";
import { useState } from "preact/hooks";

import BookCover from "../components/BookCover.jsx";
import { demoBooks } from "../data/books.js";

const shelves = ["All books", "Reading", "Want to read", "Finished"];

function statusTone(status) {
  if (status === "Reading") return "text-[#b64e3e]";
  if (status === "Finished") return "text-[#5f5754]";
  return "text-[#817b77]";
}

function LibraryRow({ book, onStatusChange }) {
  return (
    <article className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-t border-[#ddd8d4] py-4 sm:grid-cols-[56px_minmax(0,1.8fr)_minmax(110px,0.8fr)_minmax(130px,0.9fr)] sm:gap-5 sm:py-5">
      <a href="/books" className="w-12 shadow-sm sm:w-14" aria-label={`View ${book.title}`}>
        <BookCover book={book} compact />
      </a>
      <div className="min-w-0">
        <h2 className="truncate font-serif text-lg sm:text-xl">{book.title}</h2>
        <p className="mt-1 truncate text-xs text-[#77716f]">{book.author} <span className="px-1 text-[#cbc5c1]">/</span> {book.publisher}</p>
      </div>
      <div className="col-start-2 flex items-center gap-2 sm:col-start-auto sm:block">
        <span className={`text-[10px] font-bold tracking-[0.12em] uppercase ${statusTone(book.status)}`}>{book.status}</span>
        {book.status === "Reading" && <span className="text-[10px] text-[#938d8a]">· {book.progress}%</span>}
      </div>
      <label className="col-start-2 row-start-3 flex items-center gap-2 sm:col-start-auto sm:row-start-auto sm:justify-end">
        <span className="text-[10px] font-semibold tracking-[0.12em] text-[#938d8a] uppercase sm:sr-only">Move to</span>
        <select
          value={book.status}
          onChange={(event) => onStatusChange(book.id, event.currentTarget.value)}
          aria-label={`Reading status for ${book.title}`}
          className="min-w-0 flex-1 border-0 border-b border-[#cbc5c1] bg-transparent py-1 text-xs text-[#5e5754] outline-none focus:border-[#b64e3e] sm:max-w-36"
        >
          {shelves.slice(1).map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </label>
    </article>
  );
}

export default function Books() {
  const [books, setBooks] = useState(demoBooks);
  const [shelf, setShelf] = useState("All books");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesShelf = shelf === "All books" || book.status === shelf;
    const matchesSearch = `${book.title} ${book.author} ${book.publisher}`.toLowerCase().includes(query);
    return matchesShelf && matchesSearch;
  });

  function updateStatus(id, status) {
    setBooks((current) => current.map((book) => book.id === id ? { ...book, status } : book));
  }

  return (
    <div className="min-h-full bg-[#f5f3f1] px-5 py-8 text-[#282524] sm:px-8 sm:py-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col justify-between gap-5 border-b border-[#ddd8d4] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#b64e3e] uppercase">The reading room</p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">Your library</h1>
          </div>
          <a href="/admin/main/book/add/" className="inline-flex w-fit items-center gap-2 border-b border-[#282524] pb-1 text-sm font-semibold hover:border-[#b64e3e] hover:text-[#b64e3e]">
            <span aria-hidden="true">+</span> Add a book
          </a>
        </header>

        <div className="flex flex-col gap-5 border-b border-[#ddd8d4] py-5 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Filter by reading status">
            {shelves.map((item) => (
              <button key={item} type="button" aria-pressed={shelf === item} onClick={() => setShelf(item)} className={`border-b pb-1 text-xs font-semibold transition ${shelf === item ? "border-[#282524] text-[#282524]" : "border-transparent text-[#89827e] hover:text-[#282524]"}`}>
                {item}<span className="ml-1.5 text-[10px] text-[#a19a96]">{item === "All books" ? books.length : books.filter((book) => book.status === item).length}</span>
              </button>
            ))}
          </nav>
          <label className="flex items-center gap-2 border-b border-[#cbc5c1] py-2 focus-within:border-[#b64e3e] sm:w-64">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0 text-[#89827e]">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <input value={search} onInput={(event) => setSearch(event.currentTarget.value)} type="search" placeholder="Search your books" aria-label="Search your books" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a19a96]" />
          </label>
        </div>

        <div className="flex items-center justify-between py-4 text-[10px] font-bold tracking-[0.15em] text-[#938d8a] uppercase">
          <span>{shelf} <span className="ml-1 font-normal tracking-normal">({filteredBooks.length})</span></span>
          <span className="hidden sm:block">Reading status</span>
        </div>

        {filteredBooks.length ? (
          <div>
            {filteredBooks.map((book) => <LibraryRow key={book.id} book={book} onStatusChange={updateStatus} />)}
          </div>
        ) : (
          <div className="border-y border-[#ddd8d4] py-16 text-center">
            <p className="font-serif text-2xl">Nothing on this shelf yet.</p>
            <p className="mt-2 text-sm text-[#77716f]">Try another shelf or search term.</p>
          </div>
        )}

        <p className="mt-8 border-t border-[#ddd8d4] pt-4 text-[10px] text-[#938d8a]">Demo books and status changes reset when you reload.</p>
      </div>
    </div>
  );
}

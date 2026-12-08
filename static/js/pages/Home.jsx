/** @jsx h */

import { h } from "preact";

import BookCover from "../components/BookCover.jsx";
import { demoBooks } from "../data/books.js";

const currentBook = demoBooks.find((book) => book.status === "Reading");
const nextBooks = demoBooks.filter((book) => book.status === "Want to read");
const finishedBooks = demoBooks.filter((book) => book.status === "Finished");

export default function Home() {
  return (
    <div className="min-h-full bg-[#f5f3f1] px-5 py-8 text-[#282524] sm:px-8 sm:py-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col justify-between gap-5 border-b border-[#ddd8d4] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#b64e3e] uppercase">A bookish home</p>
            <h1 className="mt-3 max-w-2xl font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Make a little<br className="hidden sm:block" /> room for reading.
            </h1>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#77716f]">
            Your books, your pace. Pick up an old favorite or find your next one.
          </p>
        </header>

        <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(240px,0.7fr)] lg:gap-12 lg:py-10">
          <section aria-labelledby="current-reading-title">
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#77716f] uppercase">On your nightstand</p>
              <span className="text-xs text-[#938d8a]">01 / 02</span>
            </div>

            <article className="grid gap-6 border-y border-[#ddd8d4] py-6 sm:grid-cols-[180px_1fr] sm:gap-8 sm:py-8">
              <a href="/books" className="mx-auto w-40 shadow-xl shadow-[#282524]/15 sm:mx-0 sm:w-full" aria-label={`Open ${currentBook.title} in your library`}>
                <BookCover book={currentBook} />
              </a>
              <div className="flex flex-col justify-center">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#b64e3e] uppercase">Currently reading</p>
                <h2 id="current-reading-title" className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl">{currentBook.title}</h2>
                <p className="mt-2 text-sm text-[#77716f]">{currentBook.author}</p>
                <p className="mt-5 max-w-lg font-serif text-lg leading-7 text-[#5c5552]">{currentBook.description}</p>

                <div className="mt-7 max-w-lg">
                  <div className="mb-2 flex items-center justify-between text-xs text-[#77716f]">
                    <span>{currentBook.chapter} · page {currentBook.page} of {currentBook.pages}</span>
                    <span className="font-semibold text-[#282524]">{currentBook.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-[#e6e1de]">
                    <div className="h-full bg-[#d86652]" style={{ width: `${currentBook.progress}%` }} />
                  </div>
                </div>

                <a href="/books" className="mt-6 inline-flex w-fit items-center gap-2 border-b border-[#282524] pb-1 text-sm font-semibold hover:text-[#b64e3e] hover:border-[#b64e3e]">
                  Return to your shelf <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <div className="mt-6 grid grid-cols-3 divide-x divide-[#ddd8d4]">
              <div className="pr-3 sm:pr-5">
                <p className="font-serif text-3xl">{demoBooks.length}</p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.12em] text-[#77716f] uppercase">In your library</p>
              </div>
              <div className="px-3 sm:px-5">
                <p className="font-serif text-3xl">{demoBooks.filter((book) => book.status === "Reading").length}</p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.12em] text-[#77716f] uppercase">In progress</p>
              </div>
              <div className="pl-3 sm:pl-5">
                <p className="font-serif text-3xl">{finishedBooks.length}</p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.12em] text-[#77716f] uppercase">Finished</p>
              </div>
            </div>
          </section>

          <aside className="flex flex-col border-t border-[#ddd8d4] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#77716f] uppercase">Up next</p>
              <h2 className="mt-2 font-serif text-2xl">On your list</h2>
            </div>
            <div className="mt-4 divide-y divide-[#ddd8d4]">
              {nextBooks.map((book, index) => (
                <a key={book.id} href="/books" className="group flex items-center gap-4 py-4">
                  <span className="font-serif text-sm text-[#a19a96]">0{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-serif text-lg group-hover:text-[#b64e3e]">{book.title}</h3>
                    <p className="mt-1 truncate text-xs text-[#77716f]">{book.author}</p>
                  </div>
                  <span aria-hidden="true" className="text-[#a19a96] group-hover:text-[#282524]">↗</span>
                </a>
              ))}
            </div>

            <div className="mt-auto border-t border-[#ddd8d4] pt-6">
              <p className="font-serif text-2xl leading-tight">A book doesn’t ask for much.</p>
              <p className="mt-2 text-sm leading-6 text-[#77716f]">Just a few quiet minutes and somewhere comfortable to begin.</p>
              <a href="/books" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#b64e3e] hover:text-[#282524]">
                Find something to read <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
        </div>

        <section className="border-t border-[#ddd8d4] pt-7" aria-labelledby="finished-title">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#77716f] uppercase">Read and remembered</p>
              <h2 id="finished-title" className="mt-2 font-serif text-3xl">Recently finished</h2>
            </div>
            <a href="/books" className="text-xs font-semibold text-[#77716f] hover:text-[#b64e3e]">All books ↗</a>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {finishedBooks.map((book) => (
              <a key={book.id} href="/books" className="flex items-center gap-4 border-t border-[#ddd8d4] py-4">
                <div className="w-12 shrink-0"><BookCover book={book} compact /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-serif text-lg">{book.title}</h3>
                  <p className="mt-1 text-xs text-[#77716f]">{book.author} · {book.year}</p>
                </div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-[#817b77] uppercase">Finished</span>
              </a>
            ))}
          </div>
        </section>

        <p className="mt-8 border-t border-[#ddd8d4] pt-4 text-[10px] text-[#938d8a]">Demo books and progress are temporary until the library API is connected.</p>
      </div>
    </div>
  );
}

/** @jsx h */

import { h } from "preact";

export default function BookCover({ book, compact = false }) {
  return (
    <div className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#e8e4e1] ${book.cover} p-4`}>
      <div className="absolute left-0 top-0 h-full w-2 bg-black/10" />
      <div className="absolute inset-3 border border-current/20" />
      <div className={`relative flex h-full w-full flex-col items-center justify-center text-center ${book.ink}`}>
        <span className="text-[8px] font-bold tracking-[0.22em] uppercase opacity-65">MRBOOK EDITIONS</span>
        <span className={`mt-4 font-serif font-bold tracking-tight ${compact ? "text-4xl" : "text-5xl sm:text-6xl"}`}>
          {book.mark}
        </span>
        {!compact && (
          <>
            <span className="mt-3 max-w-[11rem] font-serif text-sm font-bold leading-tight">{book.title}</span>
            <span className="mt-2 text-[10px] font-medium opacity-70">{book.author}</span>
          </>
        )}
      </div>
    </div>
  );
}

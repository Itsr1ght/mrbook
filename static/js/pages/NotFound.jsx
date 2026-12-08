/** @jsx h */

import { h } from "preact";
import { useLocation } from "preact-iso";

export default function NotFound() {
  const { path } = useLocation();

  return (
    <section className="flex min-h-[75vh] items-center bg-[#f5f3f1] px-5 py-12 text-[#282524] sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-[10px] font-bold tracking-[0.2em] text-[#b64e3e] uppercase">A missing page</p>
        <div className="mt-5 grid gap-8 border-y border-[#d7d1cd] py-8 sm:grid-cols-[220px_1fr] sm:items-center sm:py-12">
          <p className="font-serif text-[9rem] leading-none tracking-tighter text-[#d86652]">404</p>
          <div>
            <h1 className="font-serif text-3xl font-medium sm:text-5xl">This page slipped off the shelf.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#77716f]">We couldn’t find <code className="bg-white px-1.5 py-1 text-[#282524]">{path}</code>. It may have moved, or it may never have been filed.</p>
            <a href="/" className="mt-7 inline-flex items-center gap-3 bg-[#282524] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#494341]">Return to the reading room <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

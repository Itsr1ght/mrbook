/** @jsx h */

import { h } from "preact";
import { useLocation } from "preact-iso";

export default function Header() {
  const { path } = useLocation();
  const isHome = path === "/";
  const isLibrary = path.startsWith("/books");
  const isLogin = path === "/login";

  const itemClass = (active) =>
    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active ? "bg-[#282524] font-semibold text-white" : "text-[#706a67] hover:bg-white/70 hover:text-[#282524]"}`;

  return (
    <header class="sticky top-0 z-30 border-b border-[#dfdbd8] bg-[#fbfaf9] lg:fixed lg:inset-y-0 lg:left-0 lg:w-60 lg:border-b-0 lg:border-r lg:bg-[#eee9e6]">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 lg:hidden">
        <a href="/" class="flex shrink-0 items-center gap-2 font-semibold text-[#282524]">
          <span class="flex h-8 w-8 items-center justify-center bg-[#282524] font-serif text-sm text-[#ffc1b2]">M</span>
          MrBook
        </a>
        <nav class="flex items-center gap-1" aria-label="Main navigation">
          <a href="/" aria-current={isHome ? "page" : undefined} class={`rounded-lg px-2 py-2 text-xs font-medium ${isHome ? "bg-[#282524] text-white" : "text-[#706a67]"}`}>Home</a>
          <a href="/books" aria-current={isLibrary ? "page" : undefined} class={`rounded-lg px-2 py-2 text-xs font-medium ${isLibrary ? "bg-[#282524] text-white" : "text-[#706a67]"}`}>Library</a>
          <a href="/login" aria-current={isLogin ? "page" : undefined} class="rounded-lg bg-[#e88a78] px-2 py-2 text-xs font-semibold text-[#282524]">Sign in</a>
        </nav>
      </div>

      <aside class="hidden h-full flex-col px-5 py-7 lg:flex">
        <a href="/" class="flex items-center gap-3 font-semibold text-[#282524]">
          <span class="flex h-10 w-10 items-center justify-center bg-[#282524] font-serif text-lg text-[#ffc1b2]">M</span>
          <span class="text-xl tracking-tight">MrBook</span>
        </a>

        <p class="mb-3 mt-12 px-3 text-[10px] font-bold tracking-[0.18em] text-[#938d8a] uppercase">Your reading room</p>
        <nav class="space-y-1" aria-label="Main navigation">
          <a href="/" aria-current={isHome ? "page" : undefined} class={itemClass(isHome)}>
            <span class="w-5 text-center text-base" aria-hidden="true">⌂</span> Home
          </a>
          <a href="/books" aria-current={isLibrary ? "page" : undefined} class={itemClass(isLibrary)}>
            <span class="w-5 text-center text-base" aria-hidden="true">▤</span> Library
          </a>
          <a href="/login" aria-current={isLogin ? "page" : undefined} class={itemClass(isLogin)}>
            <span class="w-5 text-center text-base" aria-hidden="true">↗</span> Sign in
          </a>
        </nav>

        <div class="mt-auto border-t border-[#d8d3cf] pt-5">
          <p class="px-3 text-[10px] font-bold tracking-[0.18em] text-[#938d8a] uppercase">A gentle goal</p>
          <div class="mt-3 rounded-2xl bg-[#fbfaf9] p-4">
            <div class="flex items-baseline justify-between gap-2">
              <span class="font-serif text-2xl font-semibold">2.5</span>
              <span class="text-xs text-[#77716f]">of 5 hrs this week</span>
            </div>
            <div class="mt-3 h-1.5 overflow-hidden bg-[#e8e4e1]">
              <div class="h-full w-1/2 bg-[#d86652]" />
            </div>
            <p class="mt-3 text-xs leading-5 text-[#77716f]">A few pages whenever you can.</p>
          </div>
          <p class="mt-5 px-3 text-[11px] text-[#938d8a]">A quiet place for good books.</p>
        </div>
      </aside>
    </header>
  );
}

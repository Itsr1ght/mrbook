/** @jsx h */

import { h } from "preact";

export default function Footer() {
  return (
    <footer class="border-t border-[#ddd8d4] bg-[#f5f3f1] px-5 py-5 lg:ml-60">
      <div class="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-center sm:flex-row sm:text-left">
        <a href="/" class="text-xs font-bold tracking-wide">MRBOOK <span class="text-[#b64e3e]">/</span> READING ROOM</a>
        <p class="text-[10px] text-[#938d8a]">Demo collection · &copy; {new Date().getFullYear()}</p>
        <a href="/books" class="text-xs font-semibold text-[#706a67] transition hover:text-[#b64e3e]">Your shelf ↗</a>
      </div>
    </footer>
  );
}

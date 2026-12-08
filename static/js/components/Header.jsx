/** @jsx h */

import { h } from "preact";
import { useLocation } from "preact-iso";

export default function Header() {
  const { path } = useLocation();

  const linkClass = (href) =>
    `text-sm transition ${
      path === href
        ? "font-semibold text-[#e5a187]"
        : "text-[#c7d0ca] hover:text-white"
    }`;

  return (
    <header class="sticky top-0 z-20 border-b border-white/10 bg-[#292623]">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" class="text-2xl font-bold text-white">
          Mr<span class="text-[#e5a187]">Book</span>
        </a>

        <div class="flex items-center gap-6">
          <a href="/" class={linkClass("/")}>
            Home
          </a>

          <a href="/books" class={linkClass("/books")}>
            Library
          </a>

          <a
            href="/login"
            class="rounded-lg bg-[#b85f43] px-5 py-2 text-white transition hover:bg-[#9f4e36]"
          >
            Login
          </a>
        </div>
      </nav>
    </header>
  );
}

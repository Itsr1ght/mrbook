/** @jsx h */

import { h } from "preact";
import { useState } from "preact/hooks";

export default function Login() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Sign-in is not connected yet. Browse the demo library while we get your reading room ready.");
  }

  return (
    <section className="min-h-[75vh] bg-[#f5f3f1] px-5 py-10 text-[#282524] sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto grid max-w-5xl border-y border-[#d7d1cd] md:grid-cols-[1fr_0.8fr]">
        <div className="py-8 sm:py-12 md:pr-12">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#b64e3e] uppercase">Member access</p>
          <h1 className="mt-3 max-w-md font-serif text-4xl font-medium leading-tight sm:text-5xl">Come back to your story.</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#77716f]">Sign in to keep your shelves and reading progress together.</p>

          <form className="mt-8 max-w-md" onSubmit={handleSubmit}>
            <label className="block border-b border-[#cbc5c1] py-3 text-[10px] font-bold tracking-[0.12em] text-[#77716f] uppercase focus-within:border-[#b64e3e]">
              Email address
              <input type="email" name="email" autoComplete="email" required placeholder="you@example.com" className="mt-2 block w-full bg-transparent text-sm font-normal normal-case tracking-normal text-[#282524] outline-none placeholder:text-[#a19a96]" />
            </label>
            <label className="mt-4 block border-b border-[#cbc5c1] py-3 text-[10px] font-bold tracking-[0.12em] text-[#77716f] uppercase focus-within:border-[#b64e3e]">
              Password
              <input type="password" name="password" autoComplete="current-password" required placeholder="Enter your password" className="mt-2 block w-full bg-transparent text-sm font-normal normal-case tracking-normal text-[#282524] outline-none placeholder:text-[#a19a96]" />
            </label>
            <button type="submit" className="mt-7 inline-flex items-center gap-3 bg-[#282524] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#494341]">
              Sign in <span aria-hidden="true">→</span>
            </button>
          </form>

          {notice && <p className="mt-4 max-w-md border-l-2 border-[#d86652] bg-white/70 px-4 py-3 text-sm leading-5 text-[#5c5552]" role="status">{notice}</p>}
          <p className="mt-7 text-sm text-[#77716f]">New here? <a href="/books" className="font-semibold text-[#b64e3e] hover:underline">Look around the library</a></p>
        </div>

        <aside className="relative mt-8 flex min-h-64 flex-col justify-between overflow-hidden bg-[#282524] p-6 text-white sm:p-8 md:my-8 md:ml-8">
          <span className="absolute -right-8 -top-10 h-48 w-48 rounded-full border border-white/10" />
          <span className="absolute -right-2 -top-4 h-36 w-36 rounded-full border border-white/10" />
          <p className="relative text-[10px] font-bold tracking-[0.2em] text-[#ffc1b2] uppercase">Your own reading room</p>
          <p className="relative max-w-sm font-serif text-3xl leading-tight">A slower scroll. A better story. A place to begin again.</p>
          <a href="/books" className="relative w-fit border-b border-[#ffc1b2] pb-1 text-sm font-semibold text-[#ffc1b2]">Visit the library ↗</a>
        </aside>
      </div>
    </section>
  );
}

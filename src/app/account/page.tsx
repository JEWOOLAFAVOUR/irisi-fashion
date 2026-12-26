"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartSidebar from "@/components/CartSidebar";

export default function AccountPage() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Account sign-in is not available yet.");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CartSidebar />

      <main className="px-6 pb-24 pt-20 md:pt-28">
        <section className="mx-auto max-w-md">
          <p className="mb-4 text-center text-[10px] tracking-[0.3em] text-neutral-500">
            IRISI FASHION
          </p>
          <h1 className="text-center text-2xl font-light tracking-[0.16em]">
            YOUR ACCOUNT
          </h1>
          <p className="mt-4 text-center text-xs leading-6 text-neutral-500">
            Sign in to access your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-12 space-y-7">
            <label className="block">
              <span className="mb-2 block text-[10px] tracking-[0.16em] text-neutral-600">
                EMAIL ADDRESS
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition-colors focus:border-black"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[10px] tracking-[0.16em] text-neutral-600">
                PASSWORD
              </span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition-colors focus:border-black"
              />
            </label>

            <button
              type="submit"
              className="w-full bg-black py-4 text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              SIGN IN
            </button>
            {message && (
              <p role="status" className="text-center text-xs text-neutral-500">
                {message}
              </p>
            )}
          </form>

          <div className="mt-10 border-t border-neutral-200 pt-6 text-center">
            <Link
              href="/"
              className="text-[10px] tracking-[0.16em] underline underline-offset-4 hover:opacity-60"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartSidebar from "@/components/CartSidebar";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CartSidebar />

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <div className="mb-12">
          <p className="text-[10px] tracking-[0.2em] text-neutral-500">
            <Link href="/shop" className="hover:text-black">
              SHOP
            </Link>
            <span className="mx-2">/</span>
            YOUR BAG
          </p>
          <h1 className="mt-5 text-2xl font-light tracking-[0.16em] md:text-3xl">
            REVIEW YOUR BAG
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="border-y border-neutral-200 py-16 text-center">
            <p className="text-sm text-neutral-600">Your bag is empty.</p>
            <Link
              href="/shop"
              className="mt-6 inline-block bg-black px-10 py-4 text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              DISCOVER THE COLLECTION
            </Link>
          </div>
        ) : (
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
            <section aria-label="Items in your bag">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4 text-[10px] tracking-[0.16em] text-neutral-500">
                <span>YOUR SELECTION</span>
                <span>{items.length} ITEMS</span>
              </div>

              <div className="divide-y divide-neutral-200">
                {items.map((item) => (
                  <article
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex gap-5 py-6"
                  >
                    <Link
                      href={`/product/${item.product.id}`}
                      className="relative h-32 w-28 shrink-0 bg-neutral-100 md:h-40 md:w-36"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="144px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 justify-between gap-4">
                      <div>
                        <p className="text-[10px] tracking-[0.14em] text-neutral-500">
                          {item.product.category}
                        </p>
                        <Link
                          href={`/product/${item.product.id}`}
                          className="mt-2 block text-sm hover:opacity-60"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-2 text-xs text-neutral-500">
                          {item.color} / {item.size}
                        </p>
                        <p className="mt-2 text-xs text-neutral-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className="shrink-0 text-xs">
                        ₦
                        {(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <aside className="h-fit border-t border-neutral-200 pt-5 lg:border-t-0 lg:pt-0">
              <h2 className="text-[10px] tracking-[0.2em]">ORDER SUMMARY</h2>
              <div className="mt-6 flex justify-between border-b border-neutral-200 pb-5 text-xs">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              <p className="py-5 text-xs leading-5 text-neutral-500">
                Shipping and any applicable taxes will be confirmed after you
                sign in.
              </p>
              <Link
                href="/account"
                className="block w-full bg-black px-5 py-4 text-center text-[10px] tracking-[0.18em] text-white transition-colors hover:bg-neutral-800"
              >
                SIGN IN TO CONTINUE
              </Link>
              <Link
                href="/shop"
                className="mt-5 block text-center text-[10px] tracking-[0.14em] underline underline-offset-4 hover:opacity-60"
              >
                CONTINUE SHOPPING
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, User, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";

const menuLinks = [
  { name: "SHOP", href: "/" },
  { name: "FW25 LOOKBOOK", href: "#" },
  { name: "NEWS", href: "#" },
  { name: "ABOUT", href: "#" },
  { name: "STORES", href: "#" },
  { name: "CAFÉ", href: "#" },
  { name: "SONNY", href: "#" },
  { name: "SOUND", href: "#" },
];

const footerLinks = [
  { name: "Client Services", href: "/client-services" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Careers", href: "/careers" },
  { name: "Instagram", href: "https://instagram.com" },
  { name: "Accessibility", href: "/accessibility" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { openCart, getItemCount } = useCartStore();
  const [itemCount, setItemCount] = useState(0);
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      );
  }, [searchQuery]);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update item count on client side only
  useEffect(() => {
    setItemCount(getItemCount());
  }, [getItemCount]);

  // Subscribe to cart changes
  useEffect(() => {
    const unsubscribe = useCartStore.subscribe((state) => {
      setItemCount(state.getItemCount());
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  // Disable body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-300">
        <nav
          style={{
            paddingLeft: "20px",
            paddingRight: "20px",
            paddingTop: "16px",
            paddingBottom: "16px",
          }}
        >
          <div className="flex items-center justify-between relative">
            {/* Left - Menu */}
            <button
              className="hover:opacity-60 transition cursor-pointer"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={22} strokeWidth={1.2} />
            </button>

            {/* Center - Logo (switches between text and image on scroll) */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <div className="relative h-6 flex items-center justify-center">
                {/* Text Logo - visible at top */}
                <h1
                  className={`text-base font-medium tracking-widest uppercase transition-opacity duration-300 ${
                    isScrolled ? "opacity-0" : "opacity-100"
                  }`}
                >
                  IRISI FASHION
                </h1>
                {/* Image Logo - visible when scrolled */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                    isScrolled ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src="/irisi-fashion-logo.jpg"
                    alt="IRISI Fashion"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
              </div>
            </Link>

            {/* Right - Icons */}
            <div className="flex items-center gap-5">
              <div
                className={`relative flex items-center justify-end overflow-visible transition-[width] duration-300 ease-out ${
                  isSearchOpen ? "w-[min(320px,55vw)]" : "w-7"
                }`}
              >
                {isSearchOpen && (
                  <div className="flex min-w-0 flex-1 items-center border-b border-black">
                    <button
                      type="button"
                      aria-label="Close search"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="mr-2 shrink-0 hover:opacity-60"
                    >
                      <X size={16} strokeWidth={1.3} />
                    </button>
                    <form
                      className="min-w-0 flex-1"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (searchResults[0]) {
                          router.push(`/product/${searchResults[0].id}`);
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }
                      }}
                    >
                      <input
                        ref={searchInputRef}
                        type="search"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Escape") {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }
                        }}
                        placeholder="Search products"
                        aria-label="Search products"
                        className="w-full bg-transparent py-2 text-xs outline-none placeholder:text-neutral-400"
                      />
                    </form>
                  </div>
                )}
                <button
                  type="button"
                  aria-label={isSearchOpen ? "Search products" : "Open search"}
                  aria-expanded={isSearchOpen}
                  onClick={() => {
                    if (isSearchOpen) {
                      setSearchQuery("");
                    }
                    setIsSearchOpen(!isSearchOpen);
                  }}
                  className="ml-2 shrink-0 hover:opacity-60 transition cursor-pointer"
                >
                  <Search size={20} strokeWidth={1.2} />
                </button>

                {isSearchOpen && searchQuery.trim() && (
                  <div className="absolute right-0 top-full z-[60] mt-4 max-h-[70vh] w-full min-w-[220px] overflow-y-auto border border-neutral-200 bg-white py-2 shadow-lg">
                    {searchResults.length > 0 ? (
                      searchResults.map((product) => (
                        <Link
                          key={product.id}
                          href={`/product/${product.id}`}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center justify-between gap-3 px-4 py-3 text-xs hover:bg-neutral-50"
                        >
                          <span className="min-w-0 truncate">
                            {product.name}
                          </span>
                          <span className="shrink-0 text-neutral-500">
                            ₦{product.price.toLocaleString()}
                          </span>
                        </Link>
                      ))
                    ) : (
                      <p className="px-4 py-3 text-xs text-neutral-500">
                        No products found.
                      </p>
                    )}
                  </div>
                )}
              </div>
              <Link
                href="/account"
                aria-label="Account"
                className="hover:opacity-60 transition cursor-pointer"
              >
                <User size={20} strokeWidth={1.2} />
              </Link>
              <button
                className="hover:opacity-60 transition cursor-pointer relative"
                onClick={openCart}
              >
                <Image
                  src="/icons/shop.png"
                  alt="Shop"
                  width={22}
                  height={20}
                />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-50"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[450px] max-w-[90vw] bg-[#555555]/95 backdrop-blur-sm z-50 transform transition-transform duration-1000 ease-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          className="flex flex-col h-full text-white"
          style={{ paddingLeft: "32px", paddingRight: "70px" }}
        >
          {/* Close Button - Top Left */}
          <div
            className="flex justify-end"
            style={{ paddingTop: "32px", paddingBottom: "32px" }}
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="hover:opacity-60 transition cursor-pointer"
            >
              <X size={25} strokeWidth={1.5} />
            </button>
          </div>

          {/* Main Menu Links */}
          <nav className="flex-1 pt-4">
            <ul className="space-y-8">
              {menuLinks.map((link) => (
                <li key={link.name} style={{ marginBottom: "20px" }}>
                  <a
                    href="#"
                    className="text-sm tracking-[0.2em] hover:opacity-60 transition block text-white/90 cursor-default"
                    style={{ fontWeight: 400 }}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.href !== "/" && link.href !== "#") {
                        return;
                      }
                      if (link.href === "/") {
                        setIsMenuOpen(false);
                      }
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter */}
          <div
            style={{
              paddingTop: "40px",
              paddingBottom: "40px",
            }}
          >
            <div className="flex items-center justify-between border-b border-white/50 pb-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/60 outline-none"
              />
              <button className="text-xs font-normal tracking-wide hover:opacity-60 transition ml-4">
                Subscribe
              </button>
            </div>
          </div>

          {/* Footer Links */}
          <div
            style={{
              paddingBottom: "48px",
            }}
          >
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

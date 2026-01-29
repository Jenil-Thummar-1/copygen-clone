"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";
import Link from "next/link";

function Dropdown({ label, items }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 hover:text-black dark:hover:text-white transition">
        {label}
        <span className="text-xs">▾</span>
      </button>

      {/* dropdown menu */}
      <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
        <div className="w-[380px] rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0b1024] shadow-xl overflow-hidden p-6">
          <div className="grid grid-cols-3 gap-x-10 gap-y-2">
            {items.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-indigo-700 dark:hover:text-indigo-400 transition"
              >
                {item.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // ✅ Scroll effect like original
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ Dark mode logo switch (based on html.dark class)
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const check = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    check();

    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => obs.disconnect();
  }, []);

  // Home dropdown like original
  const homeItems = [
    { text: "Home S1", href: "#home" },
    { text: "Home S2", href: "#home" },
    { text: "Home S3", href: "#home" },
    { text: "Home S4", href: "#home" },
    { text: "Home S5", href: "#home" },
    { text: "Home S6", href: "#home" },
    { text: "Home S7", href: "#home" },
    { text: "Home S8 (New)", href: "#home" },
  ];

  // ✅ Pages dropdown full like original
  const pagesItems = [
    { text: "About", href: "#about" },
    { text: "About S2", href: "#about" },
    { text: "Use Case", href: "#usecases" },
    { text: "Use Case Details", href: "#usecases" },
    { text: "Use Case S2", href: "#usecases" },
    { text: "Use Case Details S2", href: "#usecases" },

    { text: "Features", href: "#features" },
    { text: "Features S2 (New)", href: "#features" },
    { text: "Contact", href: "#contact" },
    { text: "Contact S2", href: "#contact" },
    { text: "Contact S3 (New)", href: "#contact" },
    { text: "Testimonials (New)", href: "#testimonials" },

    { text: "Reset", href: "#reset" },
    { text: "Reset S2", href: "#reset" },
    { text: "404 Error", href: "#404" },
    { text: "404 Error S2", href: "#404" },
    { text: "504 Error", href: "#504" },
    { text: "504 Error S2", href: "#504" },

    { text: "Terms & Condition", href: "#terms" },
    { text: "Faqs (New)", href: "#faq" },

    // ✅ Real pages
    { text: "Login", href: "/login" },
    { text: "Register", href: "/register" },
    { text: "Pricing", href: "#pricing" },
    { text: "Blog", href: "#blog" },
    { text: "Blog Single", href: "#blog" },
  ];

  return (
    <header
      className={[
        "w-full sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 dark:bg-[#050b1d]/90 backdrop-blur border-b border-black/10 dark:border-white/10 shadow-sm"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4 py-5 flex items-center justify-between">
        {/* ✅ Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={
              isDark
                ? "/assets/images/logo/logo.png"
                : "/assets/images/logo/logo-dark.png"
            }
            alt="CopyGen Logo"
            width={200} // required in Next Image
            height={36}
            className="h-[36px] w-auto rounded-xl dark:hidden"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700 dark:text-gray-200">
          <Dropdown label="Home" items={homeItems} />

          <a
            className="hover:text-black dark:hover:text-white transition"
            href="#usecases"
          >
            Use Cases
          </a>

          <a
            className="hover:text-black dark:hover:text-white transition"
            href="#features"
          >
            Features
          </a>

          <Dropdown label="Pages" items={pagesItems} />

          <a
            className="hover:text-black dark:hover:text-white transition"
            href="#pricing"
          >
            Pricing
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>

          <Link
            className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
            href="/login"
          >
            Login
          </Link>

          <button className="hidden md:inline-flex px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition">
            Start Writing
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-10 w-10 rounded-xl border border-black/10 dark:border-white/10 flex items-center justify-center"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#050b1d]">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-4 text-sm font-medium text-gray-800 dark:text-gray-200">
            <a onClick={() => setOpen(false)} href="#home">
              Home
            </a>
            <a onClick={() => setOpen(false)} href="#usecases">
              Use Cases
            </a>
            <a onClick={() => setOpen(false)} href="#features">
              Features
            </a>
            <a onClick={() => setOpen(false)} href="#pricing">
              Pricing
            </a>
            <a onClick={() => setOpen(false)} href="#faq">
              FAQs
            </a>

            <div className="pt-3 border-t border-black/10 dark:border-white/10 flex flex-col gap-3">
              <Link onClick={() => setOpen(false)} href="/login">
                Login
              </Link>
              <Link onClick={() => setOpen(false)} href="/register">
                Register
              </Link>

              <button className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                Start Writing
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

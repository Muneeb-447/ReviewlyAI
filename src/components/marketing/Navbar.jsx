
"use client";

import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import LoginDialog from "@/components/homepage/LoginDialog";

const navigationLinks = ["How it works", "Features", "FAQs"];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0  z-50 w-full border-b border-[#E6EDE7] bg-[#F7F8F5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#193D32] text-white">
            <Sparkles size={19} />
          </div>

          <span className="text-lg font-bold tracking-tight text-[#193D32] sm:text-xl">
            Reviewly <span className="font-medium text-[#477A62]">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-9">
          {navigationLinks.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-[#193D32]"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LoginDialog className="rounded-lg px-4 py-4.5 text-sm font-semibold text-[#193D32] transition-colors hover:bg-[#E6EDE7]" />
          <Link
            href="/dashboard"
            className="rounded-lg bg-[#193D32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#477A62] sm:px-5"
          >
            Get Started
          </Link>
        </div>

        <div className="relative lg:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="flex size-10 items-center justify-center rounded-lg border border-[#DCE6DE] text-[#193D32]"
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
          {mobileMenuOpen && (
            <div
              id="mobile-navigation"
              className="absolute right-0 top-12 z-50 flex w-56 flex-col gap-1 rounded-xl border border-[#DCE6DE] bg-white p-2 shadow-lg"
            >
              {navigationLinks.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#193D32] hover:bg-[#F7F8F5]"
                >
                  {item}
                </Link>
              ))}
              <div className="mt-1 flex flex-col gap-2 border-t border-[#E6EDE7] pt-2">
                <LoginDialog className="w-full rounded-lg px-4 text-sm font-semibold text-[#193D32] hover:bg-[#E6EDE7]" />
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg bg-[#193D32] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#477A62]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;

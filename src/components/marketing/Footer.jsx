
import React from "react";
import Link from "next/link";
import {
  FileText,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Who It's For", href: "#who-its-for" },
  ];

  return (
    <footer className="bg-[#F7F8F5] px-4 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#DCE6DE] pb-12 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193D32]">
                <FileText size={21} className="text-white" />
              </div>

              <span className="text-xl font-bold tracking-tight text-[#193D32]">
                Reviewly<span className="text-[#477A62]">AI</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#64716A]">
              A clearer perspective on every document.
              Write better, communicate clearly, and move forward with confidence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#193D32]">
              EXPLORE
            </h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#64716A] transition-colors duration-300 hover:text-[#477A62]"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#193D32]">
              GET STARTED
            </h3>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#64716A]">
              Ready to give your document a fresh perspective?
            </p>

            <Link
              href="/dashboard"
              className="group mt-5 inline-flex items-center gap-3 rounded-xl bg-[#193D32] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#477A62]"
            >
              Start your first review
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-3 pt-7 text-sm text-[#64716A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Reviewly AI. All rights reserved.
          </p>

          <a
            href="#home"
            className="transition-colors duration-300 hover:text-[#193D32]"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

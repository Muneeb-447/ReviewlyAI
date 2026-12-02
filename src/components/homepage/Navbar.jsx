
"use client";

import { Sparkles } from "lucide-react";

const Navbar = () => {
  return (
    <header className="flex h-[68px] w-full items-center justify-between border-b border-[#DCE6DE] bg-[#f7f8f5] px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
        <span className="font-medium text-[#8A9890]">Workspace</span>
        <span className="text-[#C9D9CE]">/</span>
        <span className="font-semibold text-[#193D32]">Saved reviews</span>
      </nav>

      {/* AI Branding */}
      <div className="flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-[#F7F8F5] px-3 py-1.5">
        <Sparkles size={15} className="text-[#477A62]" />
        <span className="text-xs font-medium text-[#477A62]">
          Powered by AI
        </span>
      </div>
    </header>
  );
};

export default Navbar;

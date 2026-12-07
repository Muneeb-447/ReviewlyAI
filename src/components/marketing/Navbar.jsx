
import { Sparkles } from "lucide-react";
import Link from "next/link";
import LoginDialog from "@/components/homepage/LoginDialog";


const Navbar = () => {
  return (
    <nav className="sticky top-0  z-50 w-full border-b border-[#E6EDE7] bg-[#F7F8F5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#193D32] text-white">
            <Sparkles size={19} />
          </div>

          <span className="text-xl font-bold tracking-tight text-[#193D32]">
            Reviewly <span className="font-medium text-[#477A62]">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-9 md:flex">
          {["How it works", "Features", "FAQs"].map((item) => (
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
        <div className="flex items-center gap-3">
         <LoginDialog className="rounded-lg px-4 py-4.5 text-sm font-semibold text-[#193D32] transition-colors hover:bg-[#E6EDE7]" />

<Link href={'/dashboard'}>
          <button className="rounded-lg bg-[#193D32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#477A62]">
            Get Started
          </button>
</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;

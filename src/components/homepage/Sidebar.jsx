
"use client";

import {
    Bookmark,
    ChevronDown,
    FileText,
    LogOut,
    PanelLeftClose,
    Plus,
    Settings,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const Sidebar = () => {
    return (
        <aside
            aria-label="Main sidebar"
            className="flex h-screen w-[260px] shrink-0 flex-col border-r border-[#DCE6DE] bg-white"
        >
            {/* Brand */}
            <div className="flex h-[76px] items-center justify-between px-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193D32]">
                        <FileText size={19} className="text-white" />
                    </div>

                    <div>
                        <h2 className="text-[17px] font-bold tracking-tight text-[#193D32]">
                            Reviewly<span className="text-[#477A62]">AI</span>
                        </h2>
                       
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Collapse sidebar"
                    className="h-8 w-8 rounded-lg text-[#8A9890] hover:bg-[#F7F8F5] hover:text-[#193D32]"
                >
                    <PanelLeftClose size={17} />
                </Button>
            </div>

            <Separator className="bg-[#E6EDE7]" />

            {/* Main navigation */}
            <div className="flex flex-1 flex-col px-4 py-6">
                {/* New review action */}
               <Button className="group h-11 w-full justify-center gap-2 rounded-xl border  bg-[#E6EDE7] text-sm font-semibold text-[#193D32] transition-all duration-200 hover:bg-[#DCE6DE] hover:text-[#193D32] active:scale-[0.98]">
  <Plus size={18} strokeWidth={2.2} className="transition-transform duration-200 group-hover:rotate-90" />
  New review
</Button>

                {/* Workspace */}
                <div className="mt-9">
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9AA69F]">
                        Workspace
                    </p>

                    <nav aria-label="Workspace navigation">
                        <Button
                            variant="ghost"
                            aria-current="page"
                            className="h-10 w-full justify-start gap-3 rounded-lg bg-white px-3 text-sm font-semibold text-[#193D32] hover:bg-[#E6EDE7]/70  hover:text-[#193D32]"
                        >
                            <Bookmark size={17} className="text-[#477A62]" />
                            Saved reviews
                        </Button>
                    </nav>
                </div>
            </div>

            {/* Bottom navigation and account */}
            <div className="px-4 pb-4">
                <Separator className="mb-4 bg-[#E6EDE7]" />

                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9AA69F]">
                    Account
                </p>

                <div className="space-y-1">
                    <Button
                        variant="ghost"
                        className="h-10 w-full justify-start gap-3 rounded-lg px-3 text-sm font-medium text-[#64716A] hover:bg-[#F7F8F5] hover:text-[#193D32]"
                    >
                        <Settings size={17} />
                        Settings
                    </Button>

                    <Button
                        variant="ghost"
                        className="h-10 w-full justify-start gap-3 rounded-lg px-3 text-sm font-medium text-[#64716A] hover:bg-[#FBEFED] hover:text-[#A34B40]"
                    >
                        <LogOut size={17} />
                        Log out
                    </Button>
                </div>

                <Separator className="my-4 bg-[#E6EDE7]" />

                {/* User account */}
                <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-[#F7F8F5]"
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6EDE7] text-sm font-bold text-[#193D32]">
                        U
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#193D32]">
                            Your account
                        </p>
                        <p className="mt-0.5 text-xs text-[#8A9890]">
                            Free plan
                        </p>
                    </div>

                    <ChevronDown size={16} className="text-[#8A9890]" />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

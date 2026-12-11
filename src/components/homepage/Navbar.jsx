
"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Sparkles, User, Settings, LogOut } from "lucide-react";
import LoginDialog from "@/components/homepage/LoginDialog";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = ({ user = null }) => {
  return (
    <header className="flex min-h-[68px] w-full items-center justify-between gap-3 border-b border-[#DCE6DE] bg-[#F7F8F5] px-4 sm:px-6 lg:px-8">

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
        <span className="font-medium text-[#8A9890]">Workspace</span>
        <span className="text-[#C9D9CE]">/</span>
        <span className="truncate font-semibold text-[#193D32]">
          Saved reviews
        </span>
      </nav>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* Authentication */}
        {user ? (
          <DropdownMenu>
          

            <DropdownMenuTrigger
              render={
                <button className="rounded-full outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#477A62]" />
              }
            >
              <Avatar className="size-9 cursor-pointer border border-[#DCE6DE]">
                <AvatarImage src={user.image || ""} alt={user.name || "User"} />
                <AvatarFallback className="bg-[#E6EDE7] font-semibold text-[#193D32]">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold text-[#193D32]">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

             

              <DropdownMenuSeparator />

              <DropdownMenuItem
                className="cursor-pointer text-red-600 focus:text-red-600"
                onClick={() => signOut({ redirectTo: "/" })}
              >
                <LogOut className="mr-2 size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (

          <LoginDialog className="h-10 rounded-lg bg-[#193D32] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#285343]" />
        )}

      </div>

    </header>
  );
};

export default Navbar;

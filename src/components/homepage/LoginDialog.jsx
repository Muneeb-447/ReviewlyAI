
"use client";

import { signInWithGoogle } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { LockKeyhole, Sparkles } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.5c1.62 0 3.06.56 4.21 1.65l3.15-3.15C17.45 1.14 14.97 0 12 0A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 4.5 12 4.5Z"
      />
    </svg>
  );
}

const LoginDialog = ({className}) => {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className={cn("bg-transparent", className)}>
            Login
          </Button>
        }
      />

      <DialogContent className="isolate max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-2xl border border-[#DCE6DE] bg-[#FDFEFC] p-5 shadow-xl shadow-[#193D32]/10 sm:gap-6 sm:p-7 sm:max-w-[420px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 size-44 rounded-full border border-[#193D32]/10 bg-[#193D32]/[0.04]"
        >
          <div className="absolute right-8 top-8 size-20 rounded-full border border-[#193D32]/10" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 size-40 rounded-full bg-[#193D32]/[0.06] blur-2xl"
        />

        <DialogHeader className="relative z-10 items-center gap-3 text-center">
          <div className="mb-1 flex size-12 items-center justify-center rounded-2xl bg-[#E6EDE7] text-[#477A62]">
            <Sparkles aria-hidden="true" className="size-5" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EDE7] px-3 py-1 text-xs font-semibold tracking-wide text-[#477A62]">
            <span className="size-1.5 rounded-full bg-[#477A62]" />
            REVIEWLY AI
          </span>
          <DialogTitle className="text-xl font-semibold tracking-tight text-[#193D32] sm:text-2xl">
            Welcome to Reviewly AI
          </DialogTitle>
          <DialogDescription className="max-w-[300px] text-sm leading-6 text-[#64716A]">
            Sign in to save and manage your document reviews.
          </DialogDescription>
        </DialogHeader>

        <form action={signInWithGoogle} className="relative z-10">
          <Button
            type="submit"
            variant="outline"
            className="h-12 w-full gap-3 rounded-xl border-[#DCE6DE] bg-white text-sm font-semibold text-[#193D32] shadow-sm transition-colors hover:border-[#A9C5B2] hover:bg-[#F7F8F5] hover:text-[#193D32]"
          >
            <GoogleIcon />
            Continue with Google
          </Button>
        </form>

        <p className="relative z-10 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-[#849188]">
          <LockKeyhole aria-hidden="true" className="size-3.5 shrink-0" />
          Your account helps keep your reviews accessible.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default LoginDialog;

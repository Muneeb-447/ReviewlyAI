import React from 'react'
import {
  Check,
  Lock,
  ArrowRight,
  FileText,
  Sparkles,
  FileUser,
  FilePenLine,
  FileBarChart,
  Newspaper,
} from "lucide-react";
import Link from "next/link";
const Hero = () => {
  return (
     <section className="mx-auto flex w-full max-w-7xl flex-col px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left: Hero Content */}
          <div className="flex flex-col items-center text-center gap-5 lg:items-start lg:text-left">

            {/* Tagline */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9D9CE] bg-[#E6EDE7] px-4 py-2 text-sm font-medium text-[#193D32]">
              <Sparkles size={15} />
              A little AI. A lot of clarity.
            </div>

            {/* Heading and Description */}
            <div className="flex flex-col gap-4">

              <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#193D32] sm:text-5xl lg:text-6xl">
                Your ideas deserve a better first draft.
              </h1>

              <h2 className="text-xl font-semibold leading-snug text-zinc-700 sm:text-2xl">
                Turn a document into your next breakthrough.
              </h2>

              <p className="max-w-xl text-base leading-8 text-zinc-500 sm:text-lg">
                Get thoughtful, actionable feedback on your writing.
                From the first assignment to the proposal that matters.
              </p>

            </div>

            {/* Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
    <Link href="/dashboard">
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#193D32] px-7 py-4 font-semibold text-white shadow-md transition duration-200 hover:scale-[1.02] hover:bg-[#477A62]">
                Review the document
                <ArrowRight size={18} />
              </button>
    </Link>

              {/* <button className="rounded-xl border border-zinc-300 bg-white px-7 py-4 font-semibold text-zinc-700 transition hover:border-[#193D32] hover:bg-[#E6EDE7] hover:text-[#193D32]">
                See how it works
              </button> */}

            </div>

            {/* Trust Indicators */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-600 lg:justify-start">

              <div className="flex items-center gap-2">
                <Check size={17} className="text-[#477A62]" />
                Free to start
              </div>

              <div className="flex items-center gap-2">
                <Lock size={16} className="text-[#477A62]" />
                Your writing stays yours.
              </div>

            </div>
          </div>

          {/* Right: Product Preview */}
          <div className="flex w-full items-center justify-center">

            <div className="relative w-full max-w-[540px]">

              {/* Decorative background */}
              <div className="absolute -inset-3 rounded-[2rem] bg-[#E6EDE7]/70 blur-2xl sm:-inset-4" />

              {/* Preview container */}
              <div className="relative aspect-[5/4] min-h-[480px] w-full overflow-hidden rounded-3xl border border-[#D5E2D8] bg-white p-4 shadow-xl sm:min-h-0 sm:p-8">

                {/* Preview Header */}
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4 sm:pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6EDE7] text-[#193D32]">
                      <FileText size={21} />
                    </div>

                    <div>
                      <p className="font-semibold text-[#193D32]">
                        Document Review
                      </p>
                      <p className="text-xs text-zinc-400">
                        Assignment.pdf
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Completed
                  </span>
                </div>

                {/* Preview Content */}
                <div className="mt-5 space-y-4">

                  <div>
                    <p className="mb-2 text-sm font-semibold text-zinc-700">
                      Overall feedback
                    </p>

                    <p className="text-sm leading-6 text-zinc-500">
                      Your document has a clear central idea. A few
                      improvements can make your writing more effective.
                    </p>
                  </div>

                  {/* Feedback Cards */}
                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-green-100 bg-green-50/70 p-3 sm:p-4">
                      <Check size={18} className="mb-2 text-green-700" />
                      <p className="text-sm font-semibold text-[#193D32]">
                        Strengths
                      </p>
                      <p className="mt-1 text-xs leading-5 text-zinc-500">
                        Clear ideas and good structure.
                      </p>
                    </div>

                    <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 sm:p-4">
                      <Sparkles size={18} className="mb-2 text-amber-600" />
                      <p className="text-sm font-semibold text-[#193D32]">
                        Improvements
                      </p>
                      <p className="mt-1 text-xs leading-5 text-zinc-500">
                        Improve clarity and transitions.
                      </p>
                    </div>

                  </div>

                  {/* Suggestion */}
                  <div className="rounded-xl border border-[#D5E2D8] bg-[#F7F8F5] p-3 sm:p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkles size={16} className="text-[#477A62]" />
                      <p className="text-sm font-semibold text-[#193D32]">
                        Suggested improvement
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="h-2 w-full rounded-full bg-zinc-200" />
                      <div className="h-2 w-5/6 rounded-full bg-zinc-200" />
                      <div className="h-2 w-3/4 rounded-full bg-zinc-200" />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Supported Document Types */}
        <div className="mt-14 border-t border-[#DDE5DF] pt-6 lg:mt-16 lg:pt-7">

          <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">

            <p className="text-sm font-semibold text-zinc-500">
              Made for the work that matters
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">

              {[
                { name: "Assignments", icon: FileText },
                { name: "Resumes", icon: FileUser },
                { name: "Proposals", icon: FilePenLine },
                { name: "Reports", icon: FileBarChart },
                { name: "Articles", icon: Newspaper },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 text-sm font-medium text-[#477A62] transition-colors hover:text-[#193D32]"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    <span>{item.name}</span>
                  </div>
                );
              })}

            </div>
          </div>
        </div>

      </section>
  )
}

export default Hero

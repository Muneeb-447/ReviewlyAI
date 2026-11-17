import React from 'react'
import { Check, Lock, ArrowRight } from "lucide-react";

const page = () => {
    return (
        <div className="flex min-h-[85vh] flex-col items-center justify-center gap-12 bg-zinc-50 px-6 py-16 lg:flex-row lg:gap-16 lg:px-20">

            {/* Left: Hero Content */}
            <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">

                <div className="mb-6 rounded-full border border-green-800 bg-green-50 px-4 py-2 text-sm font-medium text-green-800">
                    A little AI. A lot of clarity.
                </div>

                <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#193D32] sm:text-5xl lg:text-6xl">
                    Your ideas deserve a better first draft.
                </h1>

                <h2 className="mt-5 text-xl font-semibold text-zinc-700 sm:text-2xl">
                    Turn a document into your next breakthrough.
                </h2>

                <p className="mt-4 max-w-xl text-base leading-7 text-zinc-500 sm:text-lg">
                    Get thoughtful, actionable feedback on your writing.
                    From the first assignment to the proposal that matters.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <button className="flex items-center justify-center gap-2 rounded-xl bg-[#193D32] px-6 py-3.5 font-semibold hover:scale-102 text-white shadow-md transition hover:bg-[#477A62]">
                        Review the document
                        <ArrowRight size={18} />
                    </button>

                    <button className="rounded-xl border border-zinc-300 bg-white px-6 py-3.5 font-semibold text-zinc-700 transition hover:border-[#193D32] hover:text-[#193D32]">
                        See how it works
                    </button>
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

            {/* Right: Future Image Space */}
            <div className="flex w-full max-w-xl flex-1 items-center justify-center">
                <div className="flex aspect-square w-full max-w-[500px] items-center justify-center rounded-3xl border-2 border-dashed border-[#D5E2D8] bg-[#E6EDE7]/50">
                    {/* Add your product preview image here later */}
                    <span className="text-sm font-medium text-[#477A62]">
                        Product Preview
                    </span>
                </div>
            </div>

        </div>
    )
}

export default page

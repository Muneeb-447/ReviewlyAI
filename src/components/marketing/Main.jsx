
import React from "react";

const steps = [
    {
        number: "01",
        title: "Make yourself at home.",
        description:
            "Upload a PDF or DOCX, or simply paste your text. Every good idea starts somewhere.",
    },
    {
        number: "02",
        title: "Tell us what matters.",
        description:
            "Choose a document type and set your focus. Your goals shape every piece of feedback.",
    },
    {
        number: "03",
        title: "Leave with a clear next step.",
        description:
            "Understand what works, see what doesn't, and improve with practical suggestions.",
    },
];
const steps2 = [
    {
        number: "01",
        title: "Clarity & readability",
        description:
            "Make your meaning effortless to understand.",
        tagline: "A CLEAR MESSAGE"
    },
    {
        number: "02",
        title: "Structure & flow",
        description:
            "Build a story that connects, from start to finish.",
        tagline: "A STRONGER STORY"
    },
    {
        number: "03",
        title: "Grammar & tone",
        description:
            "Polish the details without losing your voice.",
        tagline: "A CONFIDENT VOICE"
    },
];


const steps3 = [
    {
        number: "01",
        category: "STUDENTS",
        title: "Go beyond the grade.",
        description:
            "Build clearer arguments and learn from every assignment.",
    },
    {
        number: "02",
        category: "JOB SEEKERS",
        title: "Make your first impression.",
        description:
            "Turn your experience into a resume that tells your story.",
    },
    {
        number: "03",
        category: "PROFESSIONALS",
        title: "Get the green light.",
        description:
            "Bring clarity and conviction to proposals and reports.",
    },
    {
        number: "04",
        category: "WRITERS",
        title: "Find your strongest voice.",
        description:
            "Keep your ideas original. Make your message land.",
    },
];


const Main = () => {
    return (
        <div>

            {/* How it works */}
            <section id="how-it-works" className="scroll-mt-18 bg-white px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[#477A62] uppercase">
                            From rough draft to ready
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-[#193D32] sm:text-4xl lg:text-5xl">
                            A fresh perspective. In three steps.
                        </h2>

                        <p className="mt-5 text-base leading-7 text-[#64716A]">
                            Getting meaningful feedback on your writing is easier than you think.
                            Here's how Reviewly AI works.
                        </p>
                    </div>

                    {/* Steps */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="group rounded-2xl border border-[#E6EDE7] bg-[#F7F8F5] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#477A62]/50 hover:shadow-lg hover:shadow-[#193D32]/5"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6EDE7] text-lg font-bold text-[#193D32] transition-colors duration-300 group-hover:bg-[#193D32] group-hover:text-white">
                                        {step.number}
                                    </span>

                                    <div className="ml-5 h-px flex-1 bg-[#DCE6DE]" />
                                </div>

                                <h3 className="mb-3 text-xl font-semibold text-[#193D32]">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-7 text-[#64716A]">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* what we offer */}

            {/* What we offer */}
            <section id="features" className="scroll-mt-18 bg-[#F7F8F5] px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

                    {/* Left Content */}
                    <div className="max-w-xl mx-auto text-center lg:text-left">
                        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#477A62]">
                            More than a grammar check
                        </p>

                        <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#193D32] sm:text-4xl lg:text-5xl">
                            Feedback that sees the bigger picture.
                        </h2>

                        <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-[#64716A] lg:mx-0">
                            Keep your voice. Strengthen your message. Get a thoughtful
                            review tailored to your document, not a one-size-fits-all
                            list of corrections.
                        </p>

                        <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
                            <div className="h-1 w-8 rounded-full bg-[#477A62]" />
                            <span className="text-sm font-medium text-[#193D32]">
                                Thoughtful feedback. Meaningful improvements.
                            </span>
                        </div>
                    </div>

                    {/* Right Feature Cards */}
                    <div className="flex flex-col gap-4">
                        {steps2.map((step) => (
                            <div
                                key={step.number}
                                className="group flex items-center gap-5 rounded-2xl border border-[#E6EDE7] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#477A62]/50 hover:shadow-lg hover:shadow-[#193D32]/5 sm:p-7"
                            >
                                {/* Number */}
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6EDE7] text-base font-bold text-[#193D32] transition-colors duration-300 group-hover:bg-[#193D32] group-hover:text-white">
                                    {step.number}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-lg font-semibold text-[#193D32]">
                                            {step.title}
                                        </h3>

                                    </div>

                                    <p className="text-sm leading-7 text-[#64716A]">
                                        {step.description}
                                    </p>
                                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#477A62]">
                                        {step.tagline}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </section>

            {/* For who and what benefits they can get */}
            <section className="bg-white px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <div className="mx-auto mb-12 max-w-2xl text-center lg:mx-0 lg:text-left">
                        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#477A62]">
                            For every next chapter
                        </p>

                        <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#193D32] sm:text-4xl lg:text-5xl">
                            Whatever you're writing, move it forward.
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#64716A] lg:mx-0">
                            Whatever your goals, get feedback that helps you communicate
                            with clarity, confidence, and purpose.
                        </p>
                    </div>

                    {/* Audience Cards */}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {steps3.map((step) => (
                            <div
                                key={step.number}
                                className="group flex flex-col rounded-2xl border border-[#E6EDE7] bg-[#F7F8F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#477A62] hover:shadow-lg hover:shadow-[#193D32]/5"
                            >
                                <p className="text-sm font-semibold tracking-wider text-[#477A62]">
                                    {step.number} / {step.category}
                                </p>

                                <h3 className="mt-6 text-xl font-semibold text-[#193D32]">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-[#64716A]">
                                    {step.description}
                                </p>

                                <div className="mt-auto pt-8">
                                    <div className="h-1 w-10 rounded-full bg-[#DCE6DE] transition-all duration-300 group-hover:w-16 group-hover:bg-[#477A62]" />
                                </div>
                            </div>
                        ))}
                    </div>



                </div>
            </section>


        </div>
    );
};

export default Main;

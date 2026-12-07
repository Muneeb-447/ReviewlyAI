
"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Plus } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
const Closing = () => {
  const [activeIndex, setActiveIndex] = useState(null);
const router = useRouter();
  const questions = [
    {
      question: "What can I upload?",
      answer:
        "You can upload PDF and DOCX documents. You can also paste your text directly into Reviewly AI if you prefer not to upload a file.",
    },
    {
      question: "Can I choose what the AI focuses on?",
      answer:
        "Absolutely! You can select your document category and provide custom instructions to guide the AI toward the areas that matter most to you.",
    },
    {
      question: "Will the review change my original document?",
      answer:
        "No. Reviewly AI analyzes your content and provides feedback separately. Your original document remains untouched.",
    },
    {
      question: "How long does a review take?",
      answer:
        "Most reviews should take only a short time, depending on the length and complexity of your document.",
    },
    {
      question: "Can I come back to my previous reviews?",
      answer:
        "Yes! You will be able to access your previous reviews from your account and revisit the feedback whenever you need it.",
    },
  ];

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <div>

    <section id="faqs" className="bg-[#193D32] px-6 py-24 sm:px-8 lg:px-12 scroll-mt-18">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#A9C5B2]">
            A LITTLE MORE CLARITY
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Good questions.
            <br />
            <span className="text-[#A9C5B2]">Clear answers.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-[#D0DDD4]">
            Everything you need to know before giving your documents a fresh
            perspective.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="flex flex-col">
          {questions.map((item, index) => {
            const isOpen = activeIndex === index;
            const triggerId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div key={item.question} className="border-b border-[#477A62]">
                {/* Question */}
                <button
                  type="button"
                  id={triggerId}
                  onClick={() => handleToggle(index)}
                  className={`flex w-full items-center justify-between gap-6 rounded-xl px-5 py-5 text-left transition-all duration-300 ${
                    isOpen
                    ? "bg-[#285344]"
                    : "bg-transparent hover:bg-[#234A3C]"
                    }`}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span className="text-base font-medium text-white sm:text-lg">
                    {item.question}
                  </span>

                  <Plus
                    aria-hidden="true"
                    size={20}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 text-white"
                        : "text-[#A9C5B2]"
                    }`}
                  />
                </button>

                {/* Answer */}
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
                    >
                  <div className="overflow-hidden">
                    <p className="max-w-xl px-5 pb-6 pr-8 text-sm leading-7 text-[#E0EAE3]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>

   
<section className="bg-white px-6 py-20 sm:px-8 lg:px-12">
  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 rounded-3xl bg-[#193D32] px-8 py-16 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-20">

    {/* Left Content */}
    <div>
      <p className="text-sm font-semibold tracking-[0.2em] text-[#A9C5B2]">
        YOUR NEXT DRAFT STARTS HERE
      </p>

      <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
        A second look.
        <br />
        <span className="text-[#A9C5B2]">
          A stronger document.
        </span>
      </h2>

      <p className="mt-6 max-w-lg text-base leading-7 text-[#D0DDD4]">
        Bring your ideas. We'll help you bring them into focus.
      </p>
    </div>

    {/* Right CTA */}
    <div className="flex flex-col items-start lg:items-end">

      {/* <Link href="/dashboard"> */}
      <button onClick={() => router.push("/dashboard")} className="group flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-base font-semibold text-[#193D32] transition-all duration-300 hover:bg-[#E6EDE7] hover:shadow-lg">
        Start your first review

        
         <ArrowUpRight
  size={18}
  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
/>
      
      </button>
  {/* </Link> */}

      <p className="mt-4 text-sm text-[#A9C5B2] lg:mr-2">
        No credit card needed
      </p>
    </div>

  </div>
</section>

            </div>
  );
};

export default Closing;

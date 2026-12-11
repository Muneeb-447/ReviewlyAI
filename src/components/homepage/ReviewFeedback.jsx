
"use client";

import { useRef, useState } from "react";

import useReviewStore from "@/store/reviewStore";
import { exportReview } from "@/lib/utils/export-review";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { LoaderCircle, WandSparkles } from "lucide-react";
import PromptCard from '@/components/homepage/PromptCard'
const ReviewFeedback = () => {
  const promptRequestInProgress = useRef(false);

  const reviewResult = useReviewStore((state) => state.reviewResult);
  const documentText = useReviewStore((state) => state.documentText);
  const category = useReviewStore((state) => state.category);

  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [promptError, setPromptError] = useState("");

  const [isPromptDialogOpen, setIsPromptDialogOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  

  if (!reviewResult) return null;

  const focusAreaFeedback = reviewResult.focusAreaFeedback || [];

  const formatTitle = (value) => value.charAt(0).toUpperCase() + value.slice(1);

  async function handleGeneratePrompt() {
    if (promptRequestInProgress.current) return;

    promptRequestInProgress.current = true;
    setIsGeneratingPrompt(true);
    setPromptError("");

    try {
      const response = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviewResult,
          documentText,
          category,
        }),
        signal: AbortSignal.timeout(65000),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        setPromptError(
          data?.error?.message ||
            data?.message ||
            "We couldn't generate an improvement prompt. Please try again."
        );
        return;
      }

      const prompt = data?.data?.prompt;
      if (!data?.success || typeof prompt !== "string" || !prompt.trim()) {
        setPromptError(
          "We couldn't generate an improvement prompt. Please try again."
        );
        return;
      }

      setGeneratedPrompt(prompt.trim());
      setIsCopied(false);
      setIsPromptDialogOpen(true);
    } catch (error) {
      setPromptError(
        error?.name === "TimeoutError" || error?.name === "AbortError"
          ? "The request took too long. Please try again."
          : "We couldn't connect to the AI service. Check your connection and try again."
      );
    } finally {
      setIsGeneratingPrompt(false);
      promptRequestInProgress.current = false;
    }
  }

  const handleCopyPrompt = async () => {
  try {
    await navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
  } catch (error) {
    console.error("Failed to copy prompt:", error);
  }
};

  return (
    <section className="min-w-0 rounded-2xl border border-[#E6EDE7] bg-white p-4 shadow-sm sm:p-7 lg:p-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#E6EDE7] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E6EDE7] px-3 py-1 text-xs font-semibold text-[#477A62]">
            <span className="size-1.5 rounded-full bg-[#477A62]" />
            Review completed
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[#193D32]">
            Your review is ready
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {reviewResult.name}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <button onClick={()=>exportReview(reviewResult)} className="h-10 w-full rounded-xl border border-[#DCE5DD] px-3 text-xs font-semibold text-[#193D32] transition hover:bg-[#F7F8F5] sm:w-auto sm:px-4 sm:text-sm">
            Export review
          </button>

          <button
            onClick={()=>handleGeneratePrompt()}
            disabled={isGeneratingPrompt}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#193D32] px-3 text-xs font-semibold text-white transition hover:bg-[#275342] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-4 sm:text-sm"
          >
          {isGeneratingPrompt ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <WandSparkles className="size-4" aria-hidden="true" />
          )}
          {isGeneratingPrompt ? "Generating Prompt..." : "Generate Improvement Prompt"}
          </button>
        </div>
      </div>

      {promptError && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {promptError}
        </p>
      )}

      {/* Performance Snapshot */}
      <div className="py-7">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#193D32]">
            Performance snapshot
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Overall document quality and individual focus area scores
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {/* Overall Score */}
          <div className="rounded-xl border border-[#193D32] bg-[#193D32] p-5">
            <p className="text-sm font-semibold text-[#C6D9CC]">
              Overall Score
            </p>

            <div className="mt-3 flex items-end gap-1">
              <span className="text-3xl font-bold tracking-tight text-white">
                {reviewResult.overallScore}
              </span>

              <span className="mb-1 text-sm font-medium text-[#C6D9CC]">
                / 100
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#A5C7AE]"
                style={{
                  width: `${reviewResult.overallScore}%`,
                }}
              />
            </div>
          </div>

          {/* Dynamic Focus Area Scores */}
          {focusAreaFeedback.map((item) => (
            <div
              key={item.focusArea}
              className="rounded-xl border border-[#DCE8DE] bg-[#E6EDE7] p-5"
            >
              <p className="text-sm font-semibold text-[#477A62]">
                {formatTitle(item.focusArea)}
              </p>

              <div className="mt-3 flex items-end gap-1">
                <span className="text-3xl font-bold tracking-tight text-[#193D32]">
                  {item.score}
                </span>

                <span className="mb-1 text-sm font-medium text-[#477A62]">
                  / 100
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#477A62]"
                  style={{
                    width: `${item.score}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed AI Feedback */}
      <div className="rounded-2xl bg-[#F7F8F5] p-4 sm:p-6">

        <div className="mb-5">
          <h2 className="text-lg font-semibold text-[#193D32]">
            Detailed AI feedback
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Insights and suggestions to improve your document
          </p>
        </div>

        <Tabs defaultValue="overview" className="w-full">

          {/* Dynamic Tabs */}
          <TabsList className="mb-5 flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl bg-[#E6EDE7] p-1">

            <TabsTrigger value="overview">
              Overview
            </TabsTrigger>

            {focusAreaFeedback.map((item) => (
              <TabsTrigger
                key={item.focusArea}
                value={item.focusArea}
              >
                {formatTitle(item.focusArea)}
              </TabsTrigger>
            ))}

            <TabsTrigger value="conclusion">
              Conclusion
            </TabsTrigger>

          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="rounded-xl bg-white p-5 sm:p-6">
              <h3 className="mb-3 font-semibold text-[#193D32]">
                Document Overview
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {reviewResult.overview}
              </p>
            </div>
          </TabsContent>

          {/* Dynamic Focus Area Feedback Tabs */}
          {focusAreaFeedback.map((item) => (
            <TabsContent
              key={item.focusArea}
              value={item.focusArea}
            >
              <div className="space-y-5">

                {/* Focus Area Header */}
                <div className="rounded-xl bg-white p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-[#193D32]">
                        {formatTitle(item.focusArea)} Analysis
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Detailed feedback for this review area
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#E6EDE7] px-4 py-2">
                      <span className="text-sm font-semibold text-[#193D32]">
                        {item.score}/100
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#E6EDE7] pt-4">
                    <p className="text-sm leading-7 text-gray-600">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Strengths */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-[#E6EDE7]">
                      <span className="text-sm font-bold text-[#477A62]">
                        +
                      </span>
                    </div>

                    <h3 className="font-semibold text-[#193D32]">
                      Strengths
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {item.strengths.length > 0 ? (
                      item.strengths.map((strength, index) => (
                        <div
                          key={index}
                          className="rounded-xl border border-[#E6EDE7] bg-white p-5"
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E6EDE7] text-sm font-semibold text-[#193D32]">
                              {index + 1}
                            </div>

                            <div>
                              <h4 className="font-semibold text-[#193D32]">
                                {strength.title}
                              </h4>

                              <p className="mt-2 text-sm leading-6 text-gray-600">
                                {strength.explanation}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-xl bg-white p-5 text-sm text-gray-500">
                        No specific strengths identified.
                      </div>
                    )}
                  </div>
                </div>

                {/* Improvements */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-[#E6EDE7]">
                      <span className="text-sm font-bold text-[#477A62]">
                        !
                      </span>
                    </div>

                    <h3 className="font-semibold text-[#193D32]">
                      Areas for Improvement
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {item.improvements.length > 0 ? (
                      item.improvements.map((improvement, index) => (
                        <div
                          key={index}
                          className="rounded-xl border border-[#E6EDE7] bg-white p-5"
                        >
                          <h4 className="font-semibold text-[#193D32]">
                            {improvement.title}
                          </h4>

                          <p className="mt-2 text-sm leading-6 text-gray-600">
                            {improvement.explanation}
                          </p>

                          <div className="mt-4 rounded-lg bg-[#E6EDE7] p-4">
                            <p className="text-xs font-semibold uppercase tracking-wide text-[#477A62]">
                              Suggested improvement
                            </p>

                            <p className="mt-2 text-sm leading-6 text-[#193D32]">
                              {improvement.suggestion}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-xl bg-white p-5 text-sm text-gray-500">
                        No improvements identified for this area.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </TabsContent>
          ))}

          {/* Conclusion Tab */}
          <TabsContent value="conclusion">
            <div className="rounded-xl bg-white p-5 sm:p-6">
              <h3 className="mb-3 font-semibold text-[#193D32]">
                Final Assessment
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {reviewResult.conclusion}
              </p>
            </div>
          </TabsContent>

        </Tabs>
      </div>

      <PromptCard
        open={isPromptDialogOpen}
        setIsOpen={setIsPromptDialogOpen}
        prompt={generatedPrompt}
        isCopied={isCopied}
        onCopy={handleCopyPrompt}
      />
    </section>
  );
};

export default ReviewFeedback;

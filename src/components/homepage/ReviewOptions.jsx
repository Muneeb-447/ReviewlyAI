"use client";

import { useState } from "react";
import { Check, FileText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

import useReviewStore from "@/store/reviewStore";
import { file } from "zod";

const categories = [
  "Assignment",
  "Resume",
  "Proposal",
  "Report",
  "Article",
  "Other",
];

const focusOptions = [
  { id: "clarity", label: "Clarity", description: "Make ideas easier to understand." },
  { id: "grammar", label: "Grammar", description: "Fix spelling and grammatical errors." },
  { id: "structure", label: "Structure", description: "Improve organization and flow." },
  { id: "tone", label: "Tone", description: "Refine voice and writing style." },
];



const ReviewOptions = () => {
  // Zustand states
  const category = useReviewStore((state) => state.category);
  const focus = useReviewStore((state) => state.focusAreas);
  const instructions = useReviewStore((state) => state.instructions);

  const selectedFile = useReviewStore((state) => state.selectedFile);
  const pastedText = useReviewStore((state) => state.pastedText);
  const inputMode = useReviewStore((state) => state.inputMode);
  const isLoading = useReviewStore((state) => state.isLoading);

  // Zustand actions
  const setCategory = useReviewStore((state) => state.setCategory);
  const setFocusAreas = useReviewStore((state) => state.setFocusAreas);
  const setInstructions = useReviewStore((state) => state.setInstructions);

  const setReviewResult = useReviewStore((state) => state.setReviewResult);
  const setIsLoading = useReviewStore((state) => state.setIsLoading);
  const setStoreError = useReviewStore((state) => state.setError);

  const handleFocusChange = (id, checked) => {
    setFocusAreas(
      checked
        ? [...focus, id]
        : focus.filter((item) => item !== id)
    );
  };


  const hasDocument =
    inputMode === "upload"
      ? Boolean(selectedFile)
      : pastedText.trim().length > 0;

  const canReview = hasDocument && focus.length > 0;

  const handleReview = async () => {

    if (!hasDocument) {
      console.log("Please upload a document or paste some text.");
      return;
    }

    if (focus.length === 0) {
      console.log("Please select at least one focus area.");
      return;
    }

    try {

      setIsLoading(true);
      setStoreError(null);
      const formData = new FormData();

      // Append review preferences
      formData.append("inputMode", inputMode);
      formData.append("category", category);
      formData.append("focusAreas", JSON.stringify(focus));
      formData.append("instructions", instructions);

      // Append document input
      if (inputMode === "upload") {
        formData.append("file", selectedFile);
      } else {
        formData.append("text", pastedText);
      }

      // Send request to backend
      const response = await fetch("/api/review", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();


      console.log("Status:", response.status);
      console.log("API response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit your document."
        );
      }


      // if (!response.ok) {
      //   throw new Error(
      //     data.message ||
      //     JSON.stringify(data.errors) ||
      //     "Failed to submit your document."
      //   );
      // }

      setReviewResult(data.data);
      // Store API response
      setReviewResult(data);

      console.log("API Response:", data);

    } catch (error) {
      setStoreError(error.message);
      console.error("Review error:", error);

    } finally {
      setIsLoading(false);
    }


  }
  return (
    <section className="space-y-5 bg-white border rounded-2xl border-[#DCE6DE] p-5 shadow-sm">
      {/* Section heading */}
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6EDE7] text-sm font-bold text-[#193D32]">
          02
        </span>


        <h2 className="text-lg font-semibold text-[#193D32]">
          Make it your review
        </h2>

      </div>

      <div className="space-y-7     ">

        {/* Document category */}
        <div className="space-y-3">

          <h3 className="text-sm text-left font-semibold text-[#193D32]">
            Document category
          </h3>



          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {categories.map((item) => {
              const isSelected = category === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-all duration-200 ${isSelected
                    ? "border-[#A9C5B2] bg-[#E6EDE7] text-[#193D32]"
                    : "border-[#DCE6DE] bg-white text-[#64716A] hover:border-[#A9C5B2] hover:bg-[#F7F8F5]"
                    }`}
                >
                  {isSelected && <Check size={15} />}
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Focus areas */}
        <div className="space-y-3">

          <h3 className="text-sm text-left font-semibold text-[#193D32]">
            What should we focus on?
          </h3>



          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {focusOptions.map((item) => {
              const isSelected = focus.includes(item.id);

              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all duration-200 ${isSelected
                    ? "border-[#A9C5B2] bg-[#F7F8F5]"
                    : "border-[#DCE6DE] bg-white hover:bg-[#F7F8F5]"
                    }`}
                >
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={(checked) =>
                      handleFocusChange(item.id, checked === true)
                    }
                    className="mt-0.5 border-[#A9B8AE] data-[state=checked]:border-[#193D32] data-[state=checked]:bg-[#193D32] data-[state=checked]:text-white"
                  />

                  <p className="text-sm font-semibold text-[#193D32]">
                    {item.label}
                  </p>

                </label>
              );
            })}
          </div>
        </div>

        {/* Additional instructions */}
        <div className="space-y-3">

          <h3 className="text-sm font-semibold text-left text-[#193D32]">
            Anything else? <span className="font-normal text-[#8A9890]">(optional)</span>
          </h3>



          <Textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value.slice(0, 1000))}
            maxLength={1000}
            placeholder="For example: Focus on making my arguments more convincing..."
            className="min-h-[110px] resize-y rounded-xl border-[#DCE6DE] bg-[#F7F8F5] p-3 text-sm text-[#193D32] placeholder:text-[#9AA69F] focus-visible:ring-[#477A62]"
          />

          <p className="text-right text-xs text-[#8A9890]">
            {instructions.length}/1000 characters
          </p>
        </div>

        {/* Review button */}
        <Button

          disabled={!canReview || isLoading}
          onClick={handleReview}
          className="h-11 w-full gap-2 rounded-xl bg-[#193D32] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#285344] disabled:cursor-not-allowed"
        >
          <Sparkles size={17} />
          {isLoading ? "Submitting..." : "Review my document"}
        </Button>
      </div>
    </section>
  );
};

export default ReviewOptions;

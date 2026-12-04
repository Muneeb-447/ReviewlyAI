
import { create } from "zustand";

const useReviewStore = create((set) => ({
  // Document
  selectedFile: null,
  pastedText: "",

  // Review preferences
  category: "Assignment",
  focusAreas: ["clarity", "grammar"],
  instructions: "",

  // Review status
  reviewResult: null,
  isLoading: false,
  error: null,

  // Actions
  setSelectedFile: (file) => set({ selectedFile: file }),

  setPastedText: (text) => set({ pastedText: text }),

  setCategory: (category) => set({ category }),

  setFocusAreas: (focusAreas) => set({ focusAreas }),

  setInstructions: (instructions) => set({ instructions }),

  setReviewResult: (result) => set({ reviewResult: result }),

  setIsLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  resetReview: () =>
    set({
      selectedFile: null,
      pastedText: "",
      category: "Assignment",
      focusAreas: ["clarity", "grammar"],
      instructions: "",
      reviewResult: null,
      isLoading: false,
      error: null,
    }),
}));

export default useReviewStore;

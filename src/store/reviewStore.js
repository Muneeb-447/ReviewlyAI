
import { create } from "zustand";

const useReviewStore = create((set) => ({
    // Document
  selectedFile: null,
  pastedText: "",
  inputMode: "upload",
  documentText: "",

  

  // Document actions
  setSelectedFile: (file) => set({ selectedFile: file }),
  setPastedText: (text) => set({ pastedText: text }),
  setInputMode: (mode) => set({ inputMode: mode }),

  // Review preferences
  category: "Assignment",
  focusAreas: ["clarity", "grammar"],
  instructions: "",

  // Review status
  reviewResult: null,
  isLoading: false,
  error: null,

    // Review option actions

  setCategory: (category) => set({ category }),

  setFocusAreas: (focusAreas) => set({ focusAreas }),

  setInstructions: (instructions) => set({ instructions }),

  setReviewResult: (result) => set({ reviewResult: result }),

  setIsLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),
  setDocumentText: (text) => set({ documentText: text }),

  resetReview: () =>
    set({
      selectedFile: null,
      pastedText: "",
      inputMode: "upload",
      documentText: "",
      category: "Assignment",
      focusAreas: ["clarity", "grammar"],
      instructions: "",
      reviewResult: null,
      isLoading: false,
      error: null,
    }),
}));

export default useReviewStore;

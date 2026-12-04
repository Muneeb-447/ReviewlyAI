
import { z } from "zod";

// ==========================================
// 1. ALLOWED VALUES
// ==========================================

const categories = [
  "Assignment",
  "Resume",
  "Proposal",
  "Report",
  "Article",
  "Other",
];

const focusOptions = [
  "clarity",
  "grammar",
  "structure",
  "tone",
];

const inputModes = ["upload", "paste"];

// ==========================================
// 2. FILE RESTRICTIONS
// ==========================================

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// ==========================================
// 3. FILE SCHEMA
// ==========================================

const fileSchema = z
  .instanceof(File, {
    message: "Please upload a valid file.",
  })
  .refine(
    (file) => file.size > 0,
    "The uploaded file is empty."
  )
  .refine(
    (file) => file.size <= MAX_FILE_SIZE,
    "File size cannot exceed 10 MB."
  )
  .refine(
    (file) => ALLOWED_FILE_TYPES.includes(file.type),
    "Only PDF and DOCX files are supported."
  )
  .refine(
    (file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      return ["pdf", "docx"].includes(extension);
    },
    "Invalid file extension."
  );

// ==========================================
// 4. REVIEW PREFERENCES SCHEMA
// ==========================================

export const reviewPreferencesSchema = z.object({
  category: z.enum(categories, {
    error: "Please select a valid document category.",
  }),
  focusAreas: z
    .array(z.enum(focusOptions))
    .min(1, "Select at least one focus area.")
    .max(4, "Invalid number of focus areas.")
    .refine(
      (areas) => new Set(areas).size === areas.length,
      "Duplicate focus areas are not allowed."
    ),

  instructions: z
    .string()
    .max(1000, "Instructions cannot exceed 1000 characters.")
    .default(""),
});

// ==========================================
// 5. COMPLETE REVIEW REQUEST SCHEMA
// ==========================================

export const reviewRequestSchema = reviewPreferencesSchema
  .extend({
    inputMode: z.enum(inputModes, {
      error: "Invalid document input method.",
    }),

    file: fileSchema.optional(),

    text: z
      .string()
      .max(50000, "Document text cannot exceed 50,000 characters.")
      .optional(),
  })
  .superRefine((data, ctx) => {

    // UPLOAD MODE VALIDATION
    if (data.inputMode === "upload") {
      if (!data.file) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: "Please upload a PDF or DOCX document.",
        });
      }

      if (data.text !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["text"],
          message: "Text input is not allowed in upload mode.",
        });
      }
    }

    // PASTE MODE VALIDATION

    if (data.inputMode === "paste") {
      if (!data.text || data.text.trim().length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["text"],
          message: "Please provide document text.",
        });
      }

      if (data.file !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: "File upload is not allowed in paste mode.",
        });
      }
    }
  });

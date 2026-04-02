import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const proofTypeEnum = z.enum(["text", "image", "video"]);
export type ProofType = z.infer<typeof proofTypeEnum>;

export const proofSchema = z.object({
  manifestationId: z.string().min(1, "Select a goal"),
  type: proofTypeEnum,
  textContent: z.string().max(1000, "Proof text should be concise").optional(),
  file: z
    .custom<File | undefined>((value) => {
      if (value === undefined) return true;
      if (typeof File === "undefined") return true;
      return value instanceof File;
    }, "Invalid file")
    .refine((file) => !file || file.size <= MAX_FILE_SIZE, "File size must be under 10MB"),
});

export type ProofValues = z.infer<typeof proofSchema>;

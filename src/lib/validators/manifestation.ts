import { z } from "zod";

export const manifestationSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description should be more descriptive"),
  visibility: z.enum(["public", "private"], {
    message: "Visibility is required",
  }),
  category: z.string().min(2, "Select a category"),
  deadline: z.string().min(1, "Deadline is required"),
});

export type ManifestationValues = z.infer<typeof manifestationSchema>;

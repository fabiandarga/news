import { z } from "zod";

export const article = z.object({
    title: z.string().min(10),
    content: z.string(),
    category: z.string(),
});
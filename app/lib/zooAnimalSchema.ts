

import { z } from "zod";

const isHttpUrl = (value: string) => {
  if (value === "") return true; // image is optional
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

export const zooAnimalSchema = z.object({
  name: z.string().trim().min(1, { error: "Name is required." }).max(100),
  species: z.string().trim().max(150),
  exhibit: z.string().trim().max(150),
  feeding_time: z.string().trim().max(100),
  image_url: z
    .string()
    .trim()
    .refine(isHttpUrl, { error: "Must be a full web address starting with http(s)://" }),
  description: z.string().trim().max(2000),
  on_display: z.boolean(),
});

export type ZooAnimalInput = z.infer<typeof zooAnimalSchema>;

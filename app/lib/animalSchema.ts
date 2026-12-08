/*
Sebastian Brown, December 7, 2026

This file defines validation rules with Zod when user submits animals
Zod check information entered into the form
Invalid inputs return custom error messages
After validate info, can can submitted the info to the database
*/

import { z } from "zod";

export const animalSchema = z.object({
    name: z.string().trim().min(2, "Enter an animal name."),
    species: z.string().trim().min(2, "Enter the animals species."),
    exhibit: z.string().trim().min(2, "Enter the animals exhibit."),
    feeding_time: z.string().trim().min(1, "Enter the animals feeding time."),
    description: z.string().trim().min(10, "Enter a longer description.")
});

export type AnimalInput = z.infer<typeof animalSchema>;
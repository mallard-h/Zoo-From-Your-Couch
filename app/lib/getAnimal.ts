/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Attempts to fetch a specified animal from the API, and returns a list of animals if successful.
 *              This sends requests through routes.ts to prevent from exposing our juicy API key to the client.
 *              Since I gave APINinjas my email and only get 3000 requests before they deny me access, I found this security important.
 */

import { Animal } from "../data/types";

export async function getAnimal(name: string): Promise<Animal[]> {
  const response = await fetch(
    `/api/?name=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    throw new Error("Failed to get yo animal, uh oh!");
  }

  const data: Animal[] = await response.json();

  return data;
}
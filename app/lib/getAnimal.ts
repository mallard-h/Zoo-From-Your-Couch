/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Attempts to fetch a specified animal from the API, and returns a list of animals if successful.
 *              This sends requests through routes.ts to prevent from exposing our juicy API key to the client.
 *              Since I gave APINinjas my email and only get 3000 requests before they deny me access, I found this security important.
 */

import { Animal } from "../data/types";
import { AnimalImage } from "../data/types";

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

function cleanMetadata(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#160;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface WikimediaPage {
  title: string;
  imageinfo?: {
    thumburl?: string;
    url?: string;
    descriptionurl?: string;
    extmetadata?: {
      Artist?: { value: string };
      Credit?: { value: string };
      LicenseShortName?: { value: string };
      LicenseUrl?: { value: string };
    };
  }[];
}

interface WikimediaResponse {
  query?: {
    pages?: Record<string, WikimediaPage>;
  };
}

export async function getAnimalImage(name: string): Promise<AnimalImage[]> {
  const response = await fetch(
    `/api/animalimages?name=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    console.warn("Failed to retrieve animal images");
    return [];
  }

  const data: WikimediaResponse = await response.json();

  const pages = data.query?.pages ?? {};

 return Object.values(pages).map((page) => {
  const info = page.imageinfo?.[0];
  const metadata = info?.extmetadata;

  return {
    scientificName: name,
    title: page.title,
    imageUrl: info?.thumburl ?? "",
    originalUrl: info?.url ?? "",
    descriptionUrl: info?.descriptionurl ?? "",
    artist: cleanMetadata(metadata?.Artist?.value ?? "Unknown"),
    credit: cleanMetadata(metadata?.Credit?.value ?? ""),
    license: metadata?.LicenseShortName?.value ?? "Unknown",
    licenseUrl: metadata?.LicenseUrl?.value ?? "",
  };
});
}
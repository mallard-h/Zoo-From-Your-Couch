

import { ZooAnimal } from "../data/types";
import { ZooAnimalInput } from "./zooAnimalSchema";

const headers = (accessToken?: string, json = false): HeadersInit => ({
  ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  ...(json ? { "Content-Type": "application/json" } : {}),
});

// Turns a failed response into an Error with the server's message
async function ensureOk(response: Response, fallback: string) {
  if (response.ok) return;
  const body = await response.json().catch(() => null);
  throw new Error(body?.error ?? fallback);
}

export async function getZooAnimals(accessToken?: string): Promise<ZooAnimal[]> {
  const response = await fetch("/api/zoo-animals", {
    headers: headers(accessToken),
    cache: "no-store",
  });
  await ensureOk(response, "Failed to load zoo animals");
  return response.json();
}

export async function createZooAnimal(accessToken: string, input: ZooAnimalInput): Promise<ZooAnimal> {
  const response = await fetch("/api/zoo-animals", {
    method: "POST",
    headers: headers(accessToken, true),
    body: JSON.stringify(input),
  });
  await ensureOk(response, "Failed to create animal");
  return response.json();
}

export async function updateZooAnimal(accessToken: string, id: string, input: ZooAnimalInput): Promise<ZooAnimal> {
  const response = await fetch(`/api/zoo-animals?id=${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: headers(accessToken, true),
    body: JSON.stringify(input),
  });
  await ensureOk(response, "Failed to update animal");
  return response.json();
}

export async function deleteZooAnimal(accessToken: string, id: string): Promise<void> {
  const response = await fetch(`/api/zoo-animals?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: headers(accessToken),
  });
  await ensureOk(response, "Failed to delete animal");
}

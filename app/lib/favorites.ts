

import { FavoriteItem } from "../data/types";

const authHeaders = (accessToken: string) => ({
  Authorization: `Bearer ${accessToken}`,
});

export async function getFavorites(accessToken: string): Promise<FavoriteItem[]> {
  const response = await fetch("/api/favorites", {
    headers: authHeaders(accessToken),
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to load favorites");
  return response.json();
}

export async function addFavorite(accessToken: string, animal: FavoriteItem): Promise<void> {
  const response = await fetch("/api/favorites", {
    method: "POST",
    headers: { ...authHeaders(accessToken), "Content-Type": "application/json" },
    body: JSON.stringify({ animal }),
  });

  if (!response.ok) throw new Error("Failed to save favorite");
}

export async function removeFavorite(accessToken: string, key: string): Promise<void> {
  const response = await fetch(`/api/favorites?key=${encodeURIComponent(key)}`, {
    method: "DELETE",
    headers: authHeaders(accessToken),
  });

  if (!response.ok) throw new Error("Failed to remove favorite");
}

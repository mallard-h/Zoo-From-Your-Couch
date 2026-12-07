

import { authenticate, unauthorized } from "../../lib/serverAuth";
import { FavoriteItem, favoriteKey } from "../../data/types";

/* ---------- GET: list the current user's favorites ---------- */

export async function GET(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();

    const { data, error } = await auth.client
      .from("favorites")
      .select("animal_data")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Favorites GET error:", error);
      return Response.json({ error: "Failed to load favorites" }, { status: 500 });
    }

    // Send back plain animal objects so the frontend can reuse the cards as-is
    return Response.json(data.map((row) => row.animal_data as FavoriteItem));
  } catch (error) {
    console.error("Favorites GET error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/* ---------- POST: add an animal to the user's favorites ---------- */

export async function POST(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();

    const body = await request.json();
    const animal = body?.animal as FavoriteItem | undefined;

    // Validate input
    if (!animal || typeof animal.name !== "string" || !animal.name.trim()) {
      return Response.json({ error: "A valid animal is required" }, { status: 400 });
    }

    const { error } = await auth.client.from("favorites").insert({
      user_id: auth.userId,
      animal_name: favoriteKey(animal), // column holds the favorite's unique key
      animal_data: animal,
    });

    // 23505 = unique violation: already favorited. Treat as success so double-clicks are harmless.
    if (error && error.code !== "23505") {
      console.error("Favorites POST error:", error);
      return Response.json({ error: "Failed to save favorite" }, { status: 500 });
    }

    return Response.json({ success: true }, { status: error ? 200 : 201 });
  } catch (error) {
    console.error("Favorites POST error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/* ---------- DELETE: remove an animal from the user's favorites ---------- */

export async function DELETE(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();

    const key = new URL(request.url).searchParams.get("key");

    if (!key || !key.trim()) {
      return Response.json({ error: "Favorite key is required" }, { status: 400 });
    }

    const { error } = await auth.client
      .from("favorites")
      .delete()
      .eq("user_id", auth.userId)
      .eq("animal_name", key);

    if (error) {
      console.error("Favorites DELETE error:", error);
      return Response.json({ error: "Failed to remove favorite" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Favorites DELETE error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

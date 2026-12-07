

import { supabase } from "../../lib/supabase";
import { authenticate, forbidden, isAdmin, unauthorized } from "../../lib/serverAuth";
import { zooAnimalSchema } from "../../lib/zooAnimalSchema";

/* ---------- GET: list animals ---------- */

export async function GET(request: Request) {
  try {
    // Logged-in users query as themselves; visitors use the anonymous client.
    // Row Level Security decides whether hidden animals are included.
    const auth = await authenticate(request);
    const client = auth ? auth.client : supabase;

    const { data, error } = await client
      .from("zoo_animals")
      .select("*")
      .order("name", { ascending: true });

    if (error) {
      console.error("Zoo animals GET error:", error);
      return Response.json({ error: "Failed to load animals" }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    console.error("Zoo animals GET error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/* ---------- POST: create an animal (admin) ---------- */

export async function POST(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();
    if (!(await isAdmin(auth.client))) return forbidden();

    const parsed = zooAnimalSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { data, error } = await auth.client
      .from("zoo_animals")
      .insert(parsed.data)
      .select()
      .single();

    if (error) {
      console.error("Zoo animals POST error:", error);
      return Response.json({ error: "Failed to create animal" }, { status: 500 });
    }

    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error("Zoo animals POST error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/* ---------- PUT: update an animal (admin) ---------- */

export async function PUT(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();
    if (!(await isAdmin(auth.client))) return forbidden();

    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      return Response.json({ error: "Animal id is required" }, { status: 400 });
    }

    const parsed = zooAnimalSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { data, error } = await auth.client
      .from("zoo_animals")
      .update({ ...parsed.data, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      // PGRST116 = no row matched that id
      const notFound = error.code === "PGRST116";
      if (!notFound) console.error("Zoo animals PUT error:", error);
      return Response.json(
        { error: notFound ? "Animal not found" : "Failed to update animal" },
        { status: notFound ? 404 : 500 }
      );
    }

    return Response.json(data);
  } catch (error) {
    console.error("Zoo animals PUT error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/* ---------- DELETE: remove an animal (admin) ---------- */

export async function DELETE(request: Request) {
  try {
    const auth = await authenticate(request);
    if (!auth) return unauthorized();
    if (!(await isAdmin(auth.client))) return forbidden();

    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      return Response.json({ error: "Animal id is required" }, { status: 400 });
    }

    const { error } = await auth.client.from("zoo_animals").delete().eq("id", id);

    if (error) {
      console.error("Zoo animals DELETE error:", error);
      return Response.json({ error: "Failed to delete animal" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Zoo animals DELETE error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

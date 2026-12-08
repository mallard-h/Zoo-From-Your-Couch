
/*
Sebastian Brown, December 7, 2026

This file handles requests to animal database
GET retrieves animals stored in Supabase
POST receives new animal information from the user
The information is validated first before getting inserted
The API returns animal records or error messages
*/

import { supabase, supabaseAs } from "../../lib/supabase";
import { animalSchema } from "../../lib/animalSchema";

// Retrieve animals from the database
export const GET = async (request: Request) => {
    const authHeader = request.headers.get("Authorization");
    const client = authHeader
        ? supabaseAs(authHeader)
        : supabase;

    const { data, error } = await client
        .from("zoo_animals")
        .select("id, name, species, exhibit, feeding_time, description")
        .order("id");

    if (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
    return Response.json(data);
};

// Add a new animal
export const POST = async (request: Request) => {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
        return Response.json({ error: "Log in first." }, { status: 401 });
    }
    const body = await request.json().catch(() => null);
    const result = animalSchema.safeParse(body);
    if (!result.success) {
        return Response.json({ error: "Invalid animal information." }, { status: 400 });
    }

    const { data, error } = await supabaseAs(authHeader)
        .from("zoo_animals")
        .insert(result.data)
        .select("id, name, species, exhibit, feeding_time, description")
        .single();

    if (error) {
        return Response.json({ error: error.message }, {
            status: error.code === "42501" ? 403 : 500
        });
    }
    return Response.json(data, { status: 201 });
};

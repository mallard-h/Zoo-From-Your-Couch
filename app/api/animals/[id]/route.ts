
/*
Sebastian Brown, December 7, 2026

This file handles requests for database animals
The animal ID is retrieved from request address
PUT and PATCH update selected animals info
DELETE removes selected animal from database
The API returns updated infor or erorr messages
*/
import { supabaseAs } from "../../../lib/supabase";
import { animalSchema } from "../../../lib/animalSchema";

interface RouteProps {
    params: Promise<{ id: string }>;
}

// Update an entire animal
export const PUT = async (request: Request, { params }: RouteProps) => {
    const authHeader = request.headers.get("Authorization");

    if (!authHeader) {
        return Response.json({ error: "Log in first" }, { status: 401 });
    }
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const result = animalSchema.safeParse(body);

    if (!result.success) {
        return Response.json({ error: "Invalid animal information." }, { status: 400 });
    }
    const { data, error } = await supabaseAs(authHeader)
        .from("zoo_animals")
        .update(result.data)
        .eq("id", id)
        .select("id, name, species, exhibit, feeding_time, description")

    if (error) {
        return Response.json({ error: error.message }, {
            status: error.code === "42501" ? 403 : 500
        });
    }
    if (data.length === 0) {
        return Response.json({ error: "The Animal wasnt found or access was denied" }, { status: 404 });
    }
    return Response.json(data[0]);
};

// Update part of an animal
export const PATCH = async (request: Request, { params }: RouteProps) => {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
        return Response.json({ error: "Log in first" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json().catch(() => null);
    const result = animalSchema.partial().safeParse(body);

    if (!result.success || Object.keys(result.data).length === 0) {
        return Response.json({ error: "Invalid animal information" }, { status: 400 });
    }
    const { data, error } = await supabaseAs(authHeader)
        .from("zoo_animals")
        .update(result.data)
        .eq("id", id)
        .select("id, name, species, exhibit, feeding_time, description")

    if (error) {
        return Response.json({ error: error.message }, {
            status: error.code === "42501" ? 403 : 500
        });
    }

    if (data.length === 0) {
        return Response.json({ error: "The Animal wasnt found or access was denied" }, { status: 404 });
    }

    return Response.json(data[0]);
};

// Delete an animal
export const DELETE = async (request: Request, { params }: RouteProps) => {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
        return Response.json({ error: "Log in first" }, { status: 401 });
    }
    const { id } = await params;
    const { data, error } = await supabaseAs(authHeader)
        .from("zoo_animals")
        .delete()
        .eq("id", id)
        .select("id");

    if (error) {
        return Response.json({ error: error.message }, {
            status: error.code === "42501" ? 403 : 500
        });
    }
    if (data.length === 0) {
        return Response.json({ error: "The Animal wasnt found or access was denied" }, { status: 404 });
    }
    return Response.json({ message: "Animal deleted" });
};



import { supabase, supabaseAs } from "./supabase";

type UserClient = ReturnType<typeof supabaseAs>;

// Returns a client acting as the logged-in user, or null if the token is missing/invalid
export async function authenticate(request: Request) {
  const authHeader = request.headers.get("Authorization");
  const token = authHeader?.replace(/^Bearer\s+/i, "");

  if (!authHeader || !token) return null;

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;

  return { client: supabaseAs(authHeader), userId: data.user.id };
}

// True only if the database says this user has the admin role
export async function isAdmin(client: UserClient): Promise<boolean> {
  const { data, error } = await client.rpc("is_admin");
  return !error && data === true;
}

export const unauthorized = () =>
  Response.json({ error: "You must be logged in" }, { status: 401 });

export const forbidden = () =>
  Response.json({ error: "Administrator access required" }, { status: 403 });

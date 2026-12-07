/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Basic AuthContext that sets the session state. Created such that all components within the app have access to the session.
 *              Updated December 7, 2026: also looks up the user's role in the "profiles" table and exposes
 *              isAdmin / roleLoading so pages and the Navbar can show admin-only content.
 *              (The role is only used to decide what to SHOW; the API and database enforce it for real.)
 */
"use client";
import { createContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface AuthContextValue {
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  roleLoading: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  session: null, loading: true, isAdmin: false, roleLoading: false
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [roleState, setRoleState] = useState<{ userId: string; isAdmin: boolean } | null>(null);

  const userId = session?.user.id ?? null;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setLoading(false);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  // Look up this user's role whenever a (different) user logs in
  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (!cancelled) setRoleState({ userId, isAdmin: data?.role === "admin" });
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Role is "loading" until we have an answer for the current user; logged out is never admin
  const roleLoading = !!userId && roleState?.userId !== userId;
  const isAdmin = !!userId && roleState?.userId === userId && roleState.isAdmin;

  return <AuthContext value={{ session, loading, isAdmin, roleLoading }}>{children}</AuthContext>;
};

export default AuthProvider;

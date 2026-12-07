/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Basic AuthContext that sets the session state. Created such that all components within the app have access to the session
 */
"use client";
 import { createContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
 
interface AuthContextValue {
    session: Session | null;
    loading: boolean;
}
 
export const AuthContext = createContext<AuthContextValue>({
  session: null, loading: true
});
 
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
        setSession(newSession);
        setLoading(false);
    });
 
    return () => data.subscription.unsubscribe();
  }, []);
 
  return <AuthContext value={{ session, loading }}>{children}</AuthContext>;
};
 
export default AuthProvider;


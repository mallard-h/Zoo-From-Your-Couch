/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: The Next.JS version of <Screen.protected> in React Native's router.
 *              This component must be used to wrap any page that we don't want un-authenticated users accessing.
 *              This was the lazy way of handling sign-outs.
 */
"use client";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) {
      router.replace("/login");
    }
  }, [session, loading, router]);

  if (loading || !session) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
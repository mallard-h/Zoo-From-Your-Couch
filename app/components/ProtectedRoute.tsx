/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: The Next.JS version of <Screen.protected> in React Native's router.
 *              Had to do some googling to figure out how to do this, 
 *              but it is the simplest way of redirecting to the login page if the user signs out.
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
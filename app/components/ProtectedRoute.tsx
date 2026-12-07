/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: The Next.JS version of <Screen.protected> in React Native's router.
 *              This component must be used to wrap any page that we don't want un-authenticated users accessing.
 *              This was the lazy way of handling sign-outs.
 *              Updated December 7, 2026: pass adminOnly to also require the admin role.
 *              Logged-out visitors go to /login; logged-in non-admins go back to the home page.
 */
"use client";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute = ({ children, adminOnly = false }: ProtectedRouteProps) => {
  const { session, loading, isAdmin, roleLoading } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!session) {
      router.replace("/login");
    } else if (adminOnly && !roleLoading && !isAdmin) {
      router.replace("/");
    }
  }, [session, loading, adminOnly, isAdmin, roleLoading, router]);

  if (loading || !session) {
    return null;
  }

  // Wait for the role lookup before deciding whether to show admin pages
  if (adminOnly && (roleLoading || !isAdmin)) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

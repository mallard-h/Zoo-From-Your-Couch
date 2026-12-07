"use client"
/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Super basic Navbar that links to all pages, as well as login/logout.
 *              Feel free to change/improve styling.
 */
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { supabase } from "../lib/supabase";


export default function Navbar() {
    const { session, isAdmin } = useContext(AuthContext);

    const handleLogOut = async () => {
        await supabase.auth.signOut();
    };

  return (
    <nav className="bg-primary border-b border-[#8D6E63]/20 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <Link href="/" className="text-2xl font-bold fg-primary">
          Zoo From Your Couch
        </Link>

        <div className="flex items-center gap-8">
        <Link href="/" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            Home
        </Link>

        <Link href="/animals" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            Animals
        </Link>

        <Link href="/about" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            About
        </Link>

        {session && (
          <Link href="/favorites" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            Favorites
          </Link>
        )}

        {isAdmin && (
          <Link href="/admin" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            Admin
          </Link>
        )}
                  
        {session ? (
            <button
              onClick={handleLogOut}
              className="flex-1 rounded-xl bg-[#4cb051] px-4 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
            >
              Log out
            </button>
        ) : (
          <>
          <Link href="/signup" className="fg-secondary hover:fg-primary transition-colors font-bold text-lg">
            Sign up
          </Link>
          <Link
            href="/login"
            className="flex-1 rounded-xl bg-[#2E7D32] px-4 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
          >
            Log in
          </Link>
          </>
        )}


        </div>

      </div>
    </nav>
  );
}

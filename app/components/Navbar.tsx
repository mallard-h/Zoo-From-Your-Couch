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
import { FavoriteContext } from "./FavoriteProvider";
import { PawPrint, House, Heart, LogIn, LogOut } from "lucide-react";

export default function Navbar() {
    const { session } = useContext(AuthContext);
    const { favorites } = useContext(FavoriteContext);

    // Log the user out
    const handleLogOut = async () => {
        await supabase.auth.signOut();
    };

    return (
        <nav className="bg-white border-b border-stone-200 px-8 py-4">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

                {/* Website title */}
                <Link
                    href="/"
                    className="flex items-center gap-2 text-xl font-bold text-green-800"
                >
                    <PawPrint size={30} />
                    Zoo From Your Couch
                </Link>

                {/* Navigation links */}
                <div className="flex flex-wrap items-center gap-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2 font-semibold text-green-800 hover:text-green-600"
                    >
                        <House size={20} />
                        Home
                    </Link>

                    <Link
                        href="/animals"
                        className="flex items-center gap-2 font-semibold text-green-800 hover:text-green-600"
                    >
                        <PawPrint size={20} />
                        Animals
                    </Link>

                    <Link
                        href="/favorites"
                        className="flex items-center gap-2 font-semibold text-green-800 hover:text-green-600"
                    >
                        <Heart size={20} />
                        Favorites ({favorites.length})
                    </Link>

                    {/* Login and logout buttons */}
                    {session ? (
                        <button
                            onClick={handleLogOut}
                            className="flex items-center gap-2 bg-green-800 text-white px-4 py-2 rounded-lg hover:bg-green-700 cursor-pointer"
                        >
                            <LogOut size={18} />
                            Log out
                        </button>
                    ) : (
                        <Link
                            href="/login"
                            className="flex items-center gap-2 bg-green-800 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                        >
                            <LogIn size={18} />
                            Log in
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
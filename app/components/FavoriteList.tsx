
"use client";

/*
Sebastian Brown, December 7, 2026

This component displays the users favorite animals
The component retrieves the favorites array using useContext
The saved animals are passed into AnimalList.tsx
Users can view and remove their favorite animals
A message displayed if there are no animals in favorites array
*/

import { useContext } from "react";
import { FavoriteContext } from "./FavoriteProvider";
import AnimalList from "./AnimalList";
import Link from "next/link";
import { Heart } from "lucide-react";

const FavoriteList = () => {

    const { favorites } = useContext(FavoriteContext);

    // Display message if favorites array is empty 
    if (favorites.length === 0) {
        return (
            <div className="text-center py-16">
                <Heart size={55} className="mx-auto text-green-700 mb-5" />
                <h2 className="text-2xl font-bold text-green-800 mb-3">
                    No Favorite Animals Yet
                </h2>

                <p className="text-stone-600 mb-6">
                    Explore the zoo and save your favorite animals!
                </p>

                <Link
                    href="/animals"
                    className="inline-block bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Explore Animals
                </Link>
            </div>
        );
    }

    // Display saved animals
    return (
        <div>

            <h2 className="text-2xl font-bold text-green-800 mb-6">
                Saved Animals ({favorites.length})
            </h2>
            <AnimalList animals={favorites} />

        </div>
    );
};

export default FavoriteList;

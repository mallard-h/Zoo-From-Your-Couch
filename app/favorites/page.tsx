
/*
Sebastian Brown, December 7, 2026

This pages purpose is to display the animals the user favorited
The FavoriteList component retrieves the saved animals from FavoriteProvider
Users can view info about their previously saved animals
Users are also able to remove animals from their favorites
The page displays favorites list (or the empty list message)
*/

import FavoriteList from "../components/FavoriteList";
import { Heart } from "lucide-react";

const Favorites = () => {
    return (
        <main className="bg-stone-100 min-h-screen">

            {/* Page heading */}
            <section className="bg-green-800 text-white text-center px-6 py-12">

                <Heart size={45} className="mx-auto mb-4" />

                <h1 className="text-4xl font-bold mb-3">
                    Your Favorite Animals
                </h1>

                <p className="text-lg">
                    Your personal collection of animals from around the world.
                </p>

            </section>

            {/* Favorite animals */}
            <section className="max-w-7xl mx-auto px-6 py-8">

                <FavoriteList />

            </section>

        </main>
    );
};

export default Favorites;

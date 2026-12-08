
"use client";

/*
Sebastian Brown, December 7, 2026

This component stores the users favorite animals
Users can add and remove animals from favorites
Context allows other components to access the favorites array
Local storage remembers the animals when the website is refreshed
The saved animals can be displayed on the favorites page
*/

import { createContext, useState, useEffect } from "react";
import { Animal } from "../data/types";

interface FavoriteContextValue {
    favorites: Animal[];
    addFavorite: (animal: Animal) => void;
    removeFavorite: (animal: Animal) => void;
    isFavorite: (animal: Animal) => boolean;
}

export const FavoriteContext = createContext<FavoriteContextValue>({
    favorites: [],
    addFavorite: () => {},
    removeFavorite: () => {},
    isFavorite: () => false
});

const FavoriteProvider = ({ children }: { children: React.ReactNode }) => {

    const [favorites, setFavorites] = useState<Animal[]>([]);

    // Retrieve previously saved animals
    useEffect(() => {
        const saved = localStorage.getItem("favoriteAnimals");
        if (saved) {
            try {
                setFavorites(JSON.parse(saved));
            } catch {
                setFavorites([]);
            }
        }
    }, []);

    // Check whether an animal is already saved
    const isFavorite = (animal: Animal) => {
        return favorites.some(
            (favorite) => favorite.name === animal.name
        );
    };

    // Add animal to favorites
    const addFavorite = (animal: Animal) => {

        if (!isFavorite(animal)) {
            const updatedFavorites = [...favorites, animal];
            setFavorites(updatedFavorites);

            localStorage.setItem(
                "favoriteAnimals",
                JSON.stringify(updatedFavorites)
            );
        }
    };

    // Remove animal from favorites
    const removeFavorite = (animal: Animal) => {

        const updatedFavorites = favorites.filter(
            (favorite) => favorite.name !== animal.name
        );

        setFavorites(updatedFavorites);
        localStorage.setItem(
            "favoriteAnimals",
            JSON.stringify(updatedFavorites)
        );
    };

    return (
        <FavoriteContext value={{
            favorites,
            addFavorite,
            removeFavorite,
            isFavorite
        }}>
            {children}
        </FavoriteContext>
    );
};

export default FavoriteProvider;

"use client";

/*
Sebastian Brown, December 7, 2026

This component stores the users favorite animals
Users can add and remove animals from favorites
Context allows other components to access the favorites array
Local storage remembers the animals when the website is refreshed
The saved animals can be displayed on the favorites page
*/

import { createContext, useState, useContext } from "react";
import { Animal } from "../data/types";
import { AuthContext } from "./AuthProvider";

interface FavoriteContextValue {
    favorites: string[];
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

interface FavoriteStorageProps {
    children: React.ReactNode;
    storageKey: string;
}

const FavoriteStorage = ({ children, storageKey }: FavoriteStorageProps) => {

    // Retrieve the users saved favorites
    const [favorites, setFavorites] = useState<string[]>(() => {

        if (!storageKey || typeof window === "undefined") {
            return [];
        }
        try {
            const saved = localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Check if animal is already saved
    const isFavorite = (animal: Animal) => {
        return favorites.includes(animal.name);
    };

    // Add animal to favorites
    const addFavorite = (animal: Animal) => {

        if (!storageKey || isFavorite(animal)) {
            return;
        }
        const updatedFavorites = [...favorites, animal.name];
        setFavorites(updatedFavorites);

        localStorage.setItem(
            storageKey,
            JSON.stringify(updatedFavorites)
        );
    };

    // Remove animal from favorites
    const removeFavorite = (animal: Animal) => {
        if (!storageKey) {
            return;
        }

        const updatedFavorites = favorites.filter(
            (name) => name !== animal.name
        );
        setFavorites(updatedFavorites);

        localStorage.setItem(
            storageKey,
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

// Connect favorites to the users account
const FavoriteProvider = ({ children }: { children: React.ReactNode }) => {
    const { session } = useContext(AuthContext);
    const userId = session?.user.id;
    const storageKey = userId
        ? "favoriteAnimals-" + userId
        : "";

    return (
        <FavoriteStorage key={storageKey} storageKey={storageKey}>
            {children}
        </FavoriteStorage>
    );
};

export default FavoriteProvider;
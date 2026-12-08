
"use client";

/*
Sebastian Brown, December 7, 2026

This component displays the users favorite animals
The component retrieves the favorites array using useContext
The saved animals are passed into AnimalList.tsx
Users can view and remove their favorite animals
A message displayed if there are no animals in favorites array
*/

import { useContext, useState, useEffect } from "react";
import { FavoriteContext } from "./FavoriteProvider";
import { AuthContext } from "./AuthProvider";
import { Animal, AnimalImage } from "../data/types";
import { getAnimal, getAnimalImage } from "../lib/getAnimal";
import AnimalList from "./AnimalList";
import Link from "next/link";
import { Heart, LogIn } from "lucide-react";

const FavoriteList = () => {

    const { session } = useContext(AuthContext);
    const { favorites } = useContext(FavoriteContext);
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [animalImages, setAnimalImages] = useState<AnimalImage[]>([]);
    const [loading, setLoading] = useState(true);

    // Retrieve saved animal information and images
    useEffect(() => {

        let active = true;
        const loadFavorites = async () => {
            setLoading(true);
            const results: Animal[] = [];
            const images: AnimalImage[] = [];

            for (const name of favorites) {
                try {
                    const data = await getAnimal(name);
                    const animal = data.find(
                        (item) => item.name.toLowerCase() === name.toLowerCase()
                    );

                    if (animal) {
                        results.push(animal);
                        const scientificName = animal.taxonomy.scientific_name;
                        if (scientificName) {
                            try {
                                const pictures = await getAnimalImage(scientificName);

                                images.push(
                                    ...pictures.filter(
                                        (image) => image.imageUrl !== ""
                                    )
                                );
                            } catch {
                                // Display animal without an image
                            }
                        }
                    }
                } catch {
                    // Continue retrieving the remaining animals
                }
            }

            if (active) {
                setAnimals(results);
                setAnimalImages(images);
                setLoading(false);
            }
        };

        loadFavorites();

        return () => {
            active = false;
        };

    }, [favorites]);

    // Display login message if user is logged out
    if (!session) {
        return (
            <div className="text-center py-16">

                <LogIn size={55} className="mx-auto text-green-700 mb-5" />
                <h2 className="text-2xl font-bold text-green-800 mb-3">
                    Log in to view your favorite animals
                </h2>
                <p className="text-stone-600 mb-6">
                    Log in or create an account to save your favorite animals
                </p>
                <Link
                    href="/login"
                    className="inline-block bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Log in
                </Link>

            </div>
        );
    }

    // Display message if favorites array is empty
    if (favorites.length === 0) {
        return (
            <div className="text-center py-16">
                <Heart size={55} className="mx-auto text-green-700 mb-5" />
                <h2 className="text-2xl font-bold text-green-800 mb-3">
                    No animals favoirted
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

    if (loading) {
        return (
            <p className="text-center text-green-800 py-8">
                Loading favorite animals...
            </p>
        );
    }

    // Display saved animals and their images
    return (
        <div>
            <h2 className="text-2xl font-bold text-green-800 mb-6">
                Saved Animals ({favorites.length})
            </h2>
            {animals.length < favorites.length && (
                <p className="text-red-600 mb-4">
                    Some favorite animals couldnt be retrieved
                </p>
            )}
            <AnimalList
                animals={animals}
                animalImages={animalImages}
            />
        </div>
    );
};

export default FavoriteList;
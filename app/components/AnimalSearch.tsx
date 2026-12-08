"use client";
/*
Sebastian Brown & Noah Stelmack, December 7, 2026

This component lets users search for animals
This components purpose is to be displayed in animals/page.tsx 
An asynchronous request retrieves animal info through our API depending on user input
This component displays errors and loading messages (if they are needed)
The aniamls the APi returns are displayed using the AnimaList component
 */


import { useState } from "react";
import { getAnimal, getAnimalImage } from "../lib/getAnimal";
import { Animal, AnimalImage } from "../data/types";
import AnimalList from "./AnimalList";
import { Search, PawPrint } from "lucide-react";

const AnimalSearch = () => {

    const [name, setName] = useState("");
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [animalImages, setAnimalImages] = useState<AnimalImage[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);
    const suggestedAnimals = [
        "Lion",
        "Tiger",
        "Elephant",
        "Giraffe",
        "Penguin",
        "Wolf",
        "Bear",
        "Zebra"
    ];

    // Retrieve animal information from the API
    const handleSearch = async (animalName: string) => {

        if (!animalName.trim()) {
            setError("Please enter an animal name.");
            return;
        }

        setName(animalName);
        setLoading(true);
        setError("");
        setAnimals([]);
        setAnimalImages([]);
        setSearched(true);

        try {
          const data = await getAnimal(animalName.trim());

          // Filter animals by name when using a popular animal button (So bear doesn't display 'beared' haha)
          const filteredAnimals = suggestedAnimals.includes(animalName)
              ? data.filter((animal) =>
                  animal.name.toLowerCase().split(" ").includes(animalName.toLowerCase())
              )
              : data;
          setAnimals(filteredAnimals);

            // Retrieve images for the returned animals
              const images = await Promise.all(
                  filteredAnimals.map(async (animal) => {
                    const scientificName = animal.taxonomy.scientific_name;
                    if (!scientificName) return [];

                    try {
                        return await getAnimalImage(scientificName);
                    } catch (error) {
                        return [];
                    }
                })
            );
            setAnimalImages(
                images.flat().filter((image) => image.imageUrl !== "")
            );
        } catch {
            setError("Unable to retrieve animal information.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            {/* Search field */}
            <div className="bg-white rounded-xl shadow p-6 mb-6">

                <h2 className="text-xl font-bold text-green-800 mb-4">
                    Find an Animal
                </h2>

                <div className="flex flex-col sm:flex-row gap-3">

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Search for an animal..."
                        aria-label="Animal name"
                        className="flex-1 border border-stone-300 rounded-lg px-4 py-3"
                    />

                    <button
                        onClick={() => handleSearch(name)}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 cursor-pointer"
                    >
                        <Search size={22} />
                        Search
                    </button>

                </div>

                {/* Suggested animals */}
                <h3 className="font-semibold text-green-800 mt-6 mb-3">
                    Popular Animals
                </h3>

                <div className="flex flex-wrap gap-2">

                    {suggestedAnimals.map((animal) => (
                        <button
                            key={animal}
                            onClick={() => handleSearch(animal)}
                            disabled={loading}
                            className="bg-stone-100 text-green-800 px-4 py-2 rounded-lg hover:bg-green-100 disabled:opacity-50 cursor-pointer"
                        >
                            {animal}
                        </button>
                    ))}
                </div>
            </div>

            {/* Loading message */}
            {loading && (
                <p className="text-center text-green-800 py-8">
                    Searching for animals...
                </p>
            )}

            {/* Error message */}
            {error && (
                <p className="text-center text-red-600 py-8">
                    {error}
                </p>
            )}

            {/* Starting message */}
            {!searched && !error && (
                <div className="text-center text-stone-500 py-12">

                    <PawPrint size={50} className="mx-auto mb-4" />

                    <p>
                        Search for an animal or choose one of our
                        popular animals to begin exploring!
                    </p>

                </div>
            )}

            {/* No results message */}
            {searched && !loading && !error && animals.length === 0 && (
                <p className="text-center text-stone-600 py-8">
                    No animals found. Try searching for another animal.
                </p>
            )}

            {/* Display animal results */}
            {!loading && !error && animals.length > 0 && (
                <div>

                    <h2 className="text-2xl font-bold text-green-800 mb-5">
                        Search Results ({animals.length})
                    </h2>

                    <AnimalList
                        animals={animals}
                        animalImages={animalImages}
                    />
                </div>
            )}
        </div>
    );
};

export default AnimalSearch;
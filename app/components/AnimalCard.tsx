
"use client";

/*
Sebastian Brown, December 7, 2026

This component displays information about an animal
The component receives an animal through props
Users can select a button to view additional animal information
Users can add and remove animals from their favorites
The component displays animal facts and the animals locations in wild
*/


import { useContext } from "react";
import { Animal, AnimalImage } from "../data/types";
import { FavoriteContext } from "./FavoriteProvider";
import { Heart, PawPrint } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AuthContext } from "./AuthProvider";

interface AnimalCardProps {
    animal: Animal;
    image?: AnimalImage;
    detailed?: boolean;
}


const AnimalCard = ({ animal, image, detailed = false }: AnimalCardProps) => {

    const { session } = useContext(AuthContext);
    const { addFavorite, removeFavorite, isFavorite } =
        useContext(FavoriteContext);
    const saved = isFavorite(animal);

    // Add or remove animal from favorites
    const handleFavorite = () => {
        if (saved) {
            removeFavorite(animal);
        } else {
            addFavorite(animal);
        }
    };

    // Animal info
    const facts = [
        { label: "Habitat", value: animal.characteristics.habitat },
        { label: "Diet", value: animal.characteristics.diet },
        { label: "Lifespan", value: animal.characteristics.lifespan },
        { label: "Top Speed", value: animal.characteristics.top_speed }
    ];
    // Additional info for details page
    if (detailed) {
        facts.push(
            { label: "Kingdom", value: animal.taxonomy.kingdom },
            { label: "Family", value: animal.taxonomy.family },
            { label: "Weight", value: animal.characteristics.weight },
            { label: "Height", value: animal.characteristics.height }
        );
    }

    return (
        <article className="bg-white rounded-xl shadow-md overflow-hidden">

            {/* Animal image and credits */}
            {image?.imageUrl ? (
                <div>
                    <div className="relative w-full h-56 overflow-hidden bg-green-100">
                        <Image
                            src={image.imageUrl}
                            alt={animal.name}
                            title={image.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="bg-stone-100 px-4 py-2 text-xs text-stone-600">
                        <p>Photo: {image.artist}</p>
                        {image.credit && (
                            <p>{image.credit}</p>
                        )}
                        <p>
                            License:{" "}
                            {image.licenseUrl ? (
                                <a
                                    href={image.licenseUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-green-800 underline"
                                >
                                    {image.license}
                                </a>
                            ) : (
                                <span>{image.license}</span>
                            )}
                        </p>

                        {(image.descriptionUrl || image.originalUrl) && (
                            <a
                                href={image.descriptionUrl || image.originalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-green-800 underline"
                            >
                                Image source
                            </a>
                        )}
                    </div>
                </div>
            ) : (
                <div className="bg-green-100 h-48 flex items-center justify-center">

                    <PawPrint size={65} className="text-green-700" />

                </div>
            )}

            <div className="bg-green-800 text-white p-5 flex justify-between items-start gap-3">
                <div>
                    <h2 className="text-2xl font-bold">
                        {animal.name}
                    </h2>
                    <p className="italic text-green-100">
                        {animal.taxonomy.scientific_name}
                    </p>
                </div>

                {/* Favorite button */}
                {session ? (
                    <button
                        onClick={handleFavorite}
                        aria-label={saved ? "Remove from favorites" : "Add to favorites"}
                        aria-pressed={saved}
                        className="cursor-pointer"
                    >
                        <Heart
                            size={28}
                            className={saved ? "fill-red-500 text-red-500" : "text-white"}
                        />
                    </button>
                ) : (
                    <Link
                        href="/login"
                        title="Log in to save favorites"
                        aria-label="Log in to save favorites"
                    >
                        <Heart size={28} className="text-white" />
                    </Link>
                )}
            </div>


            {/* Display animal facts */}
            <div className="p-5">
                <div className="grid grid-cols-2 gap-4">
                    {facts.map((fact) => (
                        <div key={fact.label}>
                            <p className="font-semibold text-green-800">
                                {fact.label}
                            </p>

                            <p className="text-sm text-stone-600">
                                {fact.value || "Not available"}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Animal locations */}
                <div className="border-t border-stone-200 mt-5 pt-4">
                    <h3 className="font-semibold text-green-800 mb-3">
                        Found In
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {animal.locations.map((location) => (
                            <span
                                key={location}
                                className="bg-stone-100 text-green-800 text-sm px-3 py-1 rounded-full"
                            >
                                {location}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Navigate to animal details */}
                {!detailed && (
                    <Link
                        href={"/animals/" + encodeURIComponent(animal.name)}
                        className="block text-center bg-green-800 text-white px-4 py-3 rounded-lg mt-5 hover:bg-green-700"
                    >
                        View Animal
                    </Link>
                )}
            </div>
        </article>
    );
};

export default AnimalCard;

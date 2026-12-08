
"use client";

/*
Sebastian Brown, December 7, 2026

This component retrieves info about a selected animal
The component receives animal name through props
An asynchronous request retrieves matching animals through our API
The selected animal is displayed into the AnimalCard component
Loading message will be displayed if the APIs response is taking some time
*/

import { useState, useEffect } from "react";
import { Animal, AnimalImage } from "../data/types";
import { getAnimal, getAnimalImage } from "../lib/getAnimal";
import AnimalCard from "./AnimalCard";
import AnimalGallery from "./AnimalGallery";
interface AnimalDetailsProps {
    name: string;
}

const AnimalDetails = ({ name }: AnimalDetailsProps) => {

    const [animal, setAnimal] = useState<Animal | null>(null);
    const [images, setImages] = useState<AnimalImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Retrieve the selected animal
    useEffect(() => {
        const loadAnimal = async () => {
            try {
                const data = await getAnimal(name);
                let selectedAnimal = data.find(
                    (item) => item.name.toLowerCase() === name.toLowerCase()
                );
                // Search using a shorter animal name if needed
                if (!selectedAnimal) {
                    const words = name.split(" ");
                    const searchName = words[words.length - 1];
                    if (searchName !== name) {
                        const results = await getAnimal(searchName);

                        selectedAnimal = results.find(
                            (item) =>
                                item.name.toLowerCase() === name.toLowerCase()
                        );
                    }
                }

                if (selectedAnimal) {
                    setAnimal(selectedAnimal);
                    // Retrieve the animal image
                    const scientificName = selectedAnimal.taxonomy.scientific_name;

                    if (scientificName) {
                                                try {
                        const pictures = await getAnimalImage(scientificName);

                        setImages(
                            pictures.filter((item) => item.imageUrl !== "")
                        );
                        } catch {
                            setImages([]);
                        }
                    }
                } else {
                    setError("Animal not found.");
                }
            } catch {
                setError("Unable to retrieve animal information.");
            } finally {
                setLoading(false);
            }
        };
        loadAnimal();
    }, [name]);

    // Display loading message
    if (loading) {
        return <p className="text-center">Loading animal information...</p>;
    }

    // Display error message
    if (error) {
        return <p className="text-center text-red-600">{error}</p>;
    }

   
    // Display detailed animal information
    return (
        <div>
            {animal && (
                <div>
                    <AnimalCard
                        animal={animal}
                        image={images[0]}
                        detailed={true}
                    />

                    {/* Animal photo gallery */}
                    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
                        <h2 className="text-2xl font-bold text-green-800 mb-5">
                            Animal Gallery
                        </h2>

                        <AnimalGallery
                            animalName={animal.name}
                            images={images.map((image) => ({
                                url: image.imageUrl,
                                alt: image.title,
                                credit: image.artist + " - " + image.license
                            }))}
                        />

                        {images.map((image) => (
                            <p key={image.imageUrl} className="text-xs text-stone-600 mt-2">
                                {image.title} — {image.artist} — {image.credit}{" "}
                                <a href={image.descriptionUrl || image.originalUrl}
                                    className="text-green-800 underline">
                                    Image source
                                </a>
                                {" | "}
                                <a href={image.licenseUrl}
                                    className="text-green-800 underline">
                                    {image.license}
                                </a>
                            </p>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnimalDetails;

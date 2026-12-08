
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
import { Animal } from "../data/types";
import { getAnimal } from "../lib/getAnimal";
import AnimalCard from "./AnimalCard";
interface AnimalDetailsProps {
    name: string;
}

const AnimalDetails = ({ name }: AnimalDetailsProps) => {
    const [animal, setAnimal] = useState<Animal | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Retrieve the selected animal
    useEffect(() => {
        const loadAnimal = async () => {

            try {
                const data = await getAnimal(name);
                const selectedAnimal = data.find(
                    (item) => item.name.toLowerCase() === name.toLowerCase()
                );
                
                if (selectedAnimal) {
                    setAnimal(selectedAnimal);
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

    // Display animal information
    return (
        <div>
            {animal && (
                <AnimalCard animal={animal} detailed={true} />
            )}
        </div>
    );
};

export default AnimalDetails;

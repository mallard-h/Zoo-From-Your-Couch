"use client";

import { useState } from "react";
import { getAnimal } from "../lib/getAnimal";
import AnimalCard from "./AnimalCard";
import { Animal } from "../data/types";

export default function AnimalSearch() {
  const [name, setName] = useState("");
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!name.trim()) return;

    setLoading(true);
    setError("");
    setAnimals([]);

    try {
      const data = await getAnimal(name);
      setAnimals(data);
    } catch {
        //Something blew up
      setError("Unable to retrieve animal data." );
    } finally {
        
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Find an animal!"
          className="form-field"
        />

        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-[#2E7D32] text-white px-5 py-2 rounded-lg hover:bg-[#256528] cursor-pointer"
        >
          Search
        </button>
      </div>

      {loading && <p>Perusing the zoo for your animal...</p>}

      {error && <p className="form-error">Something exploded: {error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {animals.map((animal, index) => (
          <AnimalCard
            key={`${animal.name}-${index}`}
            animal={animal}
          />
        ))}
      </div>

    </div>
  );
}

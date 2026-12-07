import AnimalCard from "./AnimalCard";
import { Animal } from "../data/types";

interface AnimalListProps {
  animals: Animal[];
}

export default function AnimalList({ animals }: AnimalListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {animals.map((animal) => (
        <AnimalCard
          key={`${animal.name}-${animal.taxonomy.scientific_name}`}
          animal={animal}
        />
      ))}
    </div>
  );
}
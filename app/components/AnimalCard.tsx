import { Animal } from "../data/types";
import FavoriteButton from "./FavoriteButton";

interface AnimalCardProps {
  animal: Animal;
}

const AnimalCard = ({ animal }: AnimalCardProps) => {
  const { name, taxonomy, locations, characteristics } = animal;

  return (
    <article className="bg-white rounded-xl border border-[#D6CFC1] shadow-sm overflow-hidden">

      {/* Card Header */}
      <div className="relative bg-[#2E7D32] p-5 pr-16">
        <FavoriteButton animal={animal} />
        <h2 className="text-2xl font-bold text-white">
          {name}
        </h2>

        {taxonomy.scientific_name && (
          <p className="text-sm italic text-[#E8F5E9] mt-1">
            {taxonomy.scientific_name}
          </p>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {characteristics.habitat && (
            <div>
              <p className="text-sm font-semibold fg-primary">
                Habitat
              </p>
              <p className="text-sm text-[#5D5148]">
                {characteristics.habitat}
              </p>
            </div>
          )}

          {characteristics.diet && (
            <div>
              <p className="text-sm font-semibold fg-primary">
                Diet
              </p>
              <p className="text-sm text-[#5D5148]">
                {characteristics.diet}
              </p>
            </div>
          )}

          {characteristics.lifespan && (
            <div>
              <p className="text-sm font-semibold fg-primary">
                Lifespan
              </p>
              <p className="text-sm text-[#5D5148]">
                {characteristics.lifespan}
              </p>
            </div>
          )}

          {characteristics.top_speed && (
            <div>
              <p className="text-sm font-semibold fg-primary">
                Top Speed
              </p>
              <p className="text-sm text-[#5D5148]">
                {characteristics.top_speed}
              </p>
            </div>
          )}

        </div>

        {locations?.length > 0 && (
          <div className="border-t border-[#E8E1D6] pt-4">
            <p className="text-sm font-semibold fg-primary mb-2">
              Found In
            </p>

            <div className="flex flex-wrap gap-2">
              {locations.map((location) => (
                <span
                  key={location}
                  className="bg-[#F9F7F1] text-[#8D6E63] text-xs font-medium px-3 py-1 rounded-full"
                >
                  {location}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
};

export default AnimalCard;

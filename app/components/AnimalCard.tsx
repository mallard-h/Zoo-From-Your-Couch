import { Animal, AnimalImage } from "../data/types";
import Image from "next/image";

interface AnimalCardProps {
  animal: Animal;
  image?: AnimalImage;
}

const AnimalCard = ({ animal, image }: AnimalCardProps) => {
  const { name, taxonomy, locations, characteristics } = animal;

  return (
    <article className="bg-white rounded-xl border border-[#D6CFC1] shadow-sm overflow-hidden">

      {/* Card Header */}
      <div className="bg-[#2E7D32] p-5">
        <h2 className="text-2xl font-bold text-white">
          {name}
        </h2>

        {taxonomy.scientific_name && (
          <p className="text-sm italic text-[#E8F5E9] mt-1">
            {taxonomy.scientific_name}
          </p>
        )}
      </div>

      {/* Animal Image W/ ATTRIBUTION INFORMATION AHHHHHHHHHHHHHHHHHHHHHHHHHHH*/}
      {image?.imageUrl && (
  <div>
    <div className="relative w-full h-56 overflow-hidden bg-[#F9F7F1]">
      <Image
        src={image.imageUrl}
        alt={name}
        title={image.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

    <div className="bg-stone-100 px-4 py-2 text-xs text-stone-600">
      <p>
        Photo: {image.artist}
      </p>

      {image.credit && (
        <p>{image.credit}</p>
      )}

      <div className="flex items-center gap-2 mt-1">
        <span>License:</span>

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
      </div>
    </div>
  </div>
)}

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

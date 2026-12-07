

import { ZooAnimal } from "../data/types";
import FavoriteButton from "./FavoriteButton";

const ZooAnimalCard = ({ animal }: { animal: ZooAnimal }) => {
  const { name, species, exhibit, feeding_time, image_url, description, on_display } = animal;

  return (
    <article className="bg-white rounded-xl border border-[#D6CFC1] shadow-sm overflow-hidden">

      {/* Card Header */}
      <div className="relative bg-[#2E7D32] p-5 pr-16">
        <FavoriteButton animal={animal} />
        <h2 className="text-2xl font-bold text-white">{name}</h2>
        {species && <p className="text-sm italic text-[#E8F5E9] mt-1">{species}</p>}
      </div>

      {image_url && (
        // Admins paste any image address, so a plain <img> is used instead of next/image
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image_url} alt={name} className="w-full h-48 object-cover" />
      )}

      <div className="p-5 space-y-4">
        {!on_display && (
          <p className="inline-block bg-[#FFF3D6] text-[#8D6E63] text-xs font-semibold px-3 py-1 rounded-full">
            Hidden from visitors
          </p>
        )}

        <div className="grid grid-cols-2 gap-4">
          {exhibit && (
            <div>
              <p className="text-sm font-semibold fg-primary">Exhibit</p>
              <p className="text-sm text-[#5D5148]">{exhibit}</p>
            </div>
          )}

          {feeding_time && (
            <div>
              <p className="text-sm font-semibold fg-primary">Feeding Time</p>
              <p className="text-sm text-[#5D5148]">{feeding_time}</p>
            </div>
          )}
        </div>

        {description && (
          <p className="text-sm text-[#5D5148] border-t border-[#E8E1D6] pt-4">{description}</p>
        )}
      </div>
    </article>
  );
};

export default ZooAnimalCard;


"use client";

import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { useFavorites } from "./FavoritesProvider";
import { FavoriteItem, favoriteKey } from "../data/types";

const FavoriteButton = ({ animal }: { animal: FavoriteItem }) => {
  const { session } = useContext(AuthContext);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!session) return null;

  const favorited = isFavorite(favoriteKey(animal));

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(animal)}
      aria-pressed={favorited}
      aria-label={favorited ? `Remove ${animal.name} from favorites` : `Add ${animal.name} to favorites`}
      title={favorited ? "Remove from favorites" : "Add to favorites"}
      className="absolute top-4 right-4 rounded-full p-2 text-white hover:bg-white/20 transition-colors cursor-pointer"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${favorited ? "fill-[#FFB300] stroke-[#FFB300]" : "fill-none stroke-current"}`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
};

export default FavoriteButton;


"use client";

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import AnimalCard from "./AnimalCard";
import ZooAnimalCard from "./ZooAnimalCard";
import { AuthContext } from "./AuthProvider";
import { useFavorites } from "./FavoritesProvider";
import { getZooAnimals } from "../lib/zooAnimals";
import { ZooAnimal, favoriteKey, isZooAnimal } from "../data/types";

const FavoritesList = () => {
  const { session } = useContext(AuthContext);
  const { favorites, loading } = useFavorites();
  const [zooList, setZooList] = useState<ZooAnimal[] | null>(null);

  const accessToken = session?.access_token;

  // Fetch the current zoo animals so favorites reflect the latest admin changes
  useEffect(() => {
    (async () => {
      try {
        setZooList(await getZooAnimals(accessToken));
      } catch (error) {
        console.error(error);
      }
    })();
  }, [accessToken]);

  const items = favorites.flatMap((item) => {
    if (!isZooAnimal(item) || !zooList) return [item];
    const latest = zooList.find((zoo) => zoo.id === item.id);
    return latest ? [latest] : [];
  });

  if (loading) return <p>Fetching your favorite animals...</p>;

  if (items.length === 0) {
    return (
      <p className="text-[#5D5148]">
        No favorites yet! <Link href="/" className="font-semibold fg-primary hover:underline">Browse the animals</Link> and
        tap the heart to save one here.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) =>
        isZooAnimal(item) ? (
          <ZooAnimalCard key={favoriteKey(item)} animal={item} />
        ) : (
          <AnimalCard key={favoriteKey(item)} animal={item} />
        )
      )}
    </div>
  );
};

export default FavoritesList;


"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import { FavoriteItem, favoriteKey } from "../data/types";
import { addFavorite, getFavorites, removeFavorite } from "../lib/favorites";

interface FavoritesContextValue {
  favorites: FavoriteItem[];
  loading: boolean;
  isFavorite: (key: string) => boolean;
  toggleFavorite: (animal: FavoriteItem) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue>({
  favorites: [],
  loading: false,
  isFavorite: () => false,
  toggleFavorite: async () => {},
});

export const useFavorites = () => useContext(FavoritesContext);

const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const { session } = useContext(AuthContext);
  const [stored, setStored] = useState<FavoriteItem[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  const userId = session?.user.id ?? null;
  const accessToken = session?.access_token ?? null;

  // Load this user's favorites whenever someone logs in (or a different user logs in)
  useEffect(() => {
    if (!userId || !accessToken) return;

    let cancelled = false;

    (async () => {
      try {
        const rows = await getFavorites(accessToken);
        if (!cancelled) setStored(rows);
      } catch (error) {
        console.error(error);
      } finally {
        if (!cancelled) setLoadedFor(userId);
      }
    })();

    return () => {
      cancelled = true;
    };
    // Only re-run on user change - token refreshes shouldn't refetch the list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // Logged out = no favorites visible, and still "loading" until this user's list arrives
  const favorites = session ? stored : [];
  const loading = !!session && loadedFor !== userId;

  const isFavorite = useCallback(
    (key: string) => favorites.some((item) => favoriteKey(item) === key),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (animal: FavoriteItem) => {
      if (!accessToken) return;

      const key = favoriteKey(animal);
      const alreadyFavorite = stored.some((a) => favoriteKey(a) === key);

      // Update the UI first so the heart responds instantly
      setStored((prev) =>
        alreadyFavorite
          ? prev.filter((a) => favoriteKey(a) !== key)
          : [animal, ...prev]
      );

      try {
        if (alreadyFavorite) {
          await removeFavorite(accessToken, key);
        } else {
          await addFavorite(accessToken, animal);
        }
      } catch (error) {
        console.error(error);
        // Server said no: undo the change
        setStored((prev) =>
          alreadyFavorite
            ? [animal, ...prev]
            : prev.filter((a) => favoriteKey(a) !== key)
        );
      }
    },
    [accessToken, stored]
  );

  return (
    <FavoritesContext value={{ favorites, loading, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
};

export default FavoritesProvider;

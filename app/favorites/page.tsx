

import ProtectedRoute from "../components/ProtectedRoute";
import FavoritesList from "../components/FavoritesList";

const FavoritesPage = () => {
  return (
    <ProtectedRoute>
      <main className="max-w-7xl mx-auto w-full p-6">
        <h2 className="text-2xl font-bold fg-primary mb-4">My Favorite Animals</h2>
        <FavoritesList />
      </main>
    </ProtectedRoute>
  );
};

export default FavoritesPage;

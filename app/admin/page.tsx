

import ProtectedRoute from "../components/ProtectedRoute";
import AdminAnimalManager from "../components/AdminAnimalManager";

const AdminPage = () => {
  return (
    <ProtectedRoute adminOnly>
      <main className="max-w-5xl mx-auto w-full p-6">
        <h2 className="text-2xl font-bold fg-primary mb-4">Manage Zoo Animals</h2>
        <AdminAnimalManager />
      </main>
    </ProtectedRoute>
  );
};

export default AdminPage;


/*
Sebastian Brown, December 7, 2026

This page allows users to explore/browse differnet animals cards
Users can enter the name of an animal they are in search of, inside the search component.
The AnimalSearch component sends a request to the API to retrieve animals matching the users input
The returned animals are then displayed using .Map() in AnimalList.tsx
This allows users to essentially filter out the animals, and more quickly view the information they are looking for
 */

import AnimalSearch from "../components/AnimalSearch";
import AnimalForm from "../components/AnimalForm";
const Animals = () => {
    return (
        <main className="bg-stone-100 min-h-screen">

            {/* Page heading */}
            <section className="bg-green-800 text-white text-center px-6 py-12">
                <h1 className="text-4xl font-bold mb-3">
                    Explore Animals
                </h1>

                <p className="text-lg">
                    Discover animals from all over the world
                </p>

            </section>

            {/* Animal search */}
            <section className="max-w-7xl mx-auto px-6 py-8">
                <AnimalSearch />
                <AnimalForm />
            </section>

        </main>
    );
};

export default Animals;

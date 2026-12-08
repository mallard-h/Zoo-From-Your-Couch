
/*
Sebastian Brown, December 7, 2026

This page is reusable and is used for every animal, it displays information about the selected animal
The animals name is retrieved from the page address
The name is passed to the AnimalDetails component
The component retrieves and displays information about the selected animal
Users can navigate back to the animal browsing page.
*/

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AnimalDetails from "../../components/AnimalDetails";

interface PageProps {
    params: Promise<{ id: string }>;
}

const AnimalPage = async ({ params }: PageProps) => {
    const { id } = await params;

    return (
        <main className="bg-stone-100 min-h-screen">

            {/*Page heading */}
            <section className="bg-green-800 text-white text-center px-6 py-12">
                <h1 className="text-4xl font-bold mb-3">
                    Animal Details
                </h1>
                <p className="text-lg">
                    Learn more about your selected animal
                </p>
            </section>

            {/* Animal information */}
            <section className="max-w-4xl mx-auto px-6 py-8">
                <Link
                    href="/animals"
                    className="inline-flex items-center gap-2 text-green-800 font-semibold mb-6 hover:text-green-600"
                >
                    <ArrowLeft size={20} />
                    Back to Animals
                </Link>

                <AnimalDetails key={id} name={decodeURIComponent(id)} />
            </section>
        </main>
    );
};

export default AnimalPage;

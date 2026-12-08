/*
Sebastian Brown, December 7, 2026

This is our home page! It is what greets the user after they log in, and allows them to start navigating our zoo
This page displays lot of information (for navagation), as well as some of our biggest components/website features
The user can select the 'Explore Animals' link to go to the animal browsing page for more information
This page displays a welcome to the user and three cards, showing our websites main features.
 */


import Link from "next/link";
import { PawPrint, Search, Images, Heart } from "lucide-react";

const Home = () => {
    return (
        <main className="bg-stone-100 min-h-screen">

            {/* Welcome section */}
            <section className="bg-green-800 text-white text-center px-6 py-20">

                <PawPrint size={70} className="mx-auto mb-5" />

                <h1 className="text-4xl md:text-6xl font-bold mb-5">
                    Zoo From Your Couch
                </h1>

                <p className="text-lg max-w-2xl mx-auto mb-8">
                    Explore the animal kingdom, discover interesting animal
                    facts, and experience the zoo from the comfort of your home.
                </p>

                <Link
                    href="/animals"
                    className="inline-block bg-amber-400 text-green-950 font-bold px-8 py-3 rounded-lg hover:bg-amber-300"
                >
                    Explore Animals
                </Link>

            </section>

            {/* Website features */}
            <section className="max-w-6xl mx-auto px-6 py-12">

                <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
                    Discover Our Virtual Zoo
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Explore animals card */}
                    <div className="bg-white rounded-xl shadow-md p-8 text-center">

                        <Search size={45} className="mx-auto text-green-700 mb-4" />

                        <h3 className="text-xl font-bold text-green-800 mb-3">
                            Explore Animals
                        </h3>

                        <p className="text-stone-600">
                            Search for your favorite animals and learn
                            about their habitats, diets and characteristics.
                        </p>

                    </div>

                    {/* Animal galleries card */}
                    <div className="bg-white rounded-xl shadow-md p-8 text-center">

                        <Images size={45} className="mx-auto text-green-700 mb-4" />

                        <h3 className="text-xl font-bold text-green-800 mb-3">
                            Animal Galleries
                        </h3>

                        <p className="text-stone-600">
                            Discover photographs of animals from
                            around the world.
                        </p>

                    </div>

                    {/* Favorite animals card */}
                    <div className="bg-white rounded-xl shadow-md p-8 text-center">

                        <Heart size={45} className="mx-auto text-green-700 mb-4" />

                        <h3 className="text-xl font-bold text-green-800 mb-3">
                            Save Your Favorites
                        </h3>

                        <p className="text-stone-600">
                            Create your own collection of favorite
                            animals to visit again later.
                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Home;

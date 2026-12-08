
"use client";

/*
Sebastian Brown, December 7, 2026

This component allows users to submit animal information
React Hook Form and Zod validate information entered
Asynchronous requests retrieve and update animals in Supabase
Administrators are able to edit and delete animals from database
This component displays animal records and error messages when needed
*/

import { useContext, useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { animalSchema, AnimalInput } from "../lib/animalSchema";
import { DatabaseAnimal } from "../data/types";
import { AuthContext } from "./AuthProvider";
import { supabase } from "../lib/supabase";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

const emptyAnimal: AnimalInput = {
    name: "",
    species: "",
    exhibit: "",
    feeding_time: "",
    description: ""
};

const AnimalForm = () => {
    const { session } = useContext(AuthContext);
    const [animals, setAnimals] = useState<DatabaseAnimal[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [adminId, setAdminId] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const userId = session?.user.id;
    const token = session?.access_token;
    const isAdmin = !!userId && adminId === userId;
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<AnimalInput>({
        resolver: zodResolver(animalSchema),
        defaultValues: emptyAnimal
    });

    // Retrieve animals from our database
    useEffect(() => {
        let active = true;
        const loadAnimals = async () => {
            setLoading(true);
            try {
                const response = await fetch("/api/animals", {
                    headers: token ? {
                        Authorization: "Bearer " + token
                    } : {}
                });

                if (!response.ok) {
                    throw new Error("Unable to retrieve animals.");
                }

                const data = await response.json();
                if (active) {
                    setAnimals(data);
                }
            } catch {
                if (active) {
                    setError("Unable to retrieve community animals.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };
        loadAnimals();
        return () => {
            active = false;
        };
    }, [token]);

    // Check if the user is an administrator
    useEffect(() => {

        if (!userId) return;
        let active = true;
        const checkAdmin = async () => {
            const { data } = await supabase
                .from("profiles")
                .select("role")
                .eq("id", userId);
            if (active) {
                if (data && data.length > 0 && data[0].role === "admin") {
                    setAdminId(userId);
                } else {
                    setAdminId("");
                }
            }
        };
        checkAdmin();
        return () => {
            active = false;
        };
    }, [userId]);

    // Add or update an animal
    const onSubmit: SubmitHandler<AnimalInput> = async (data) => {

        if (!session) return;
        if (editingId !== null && !isAdmin) return;
        setError("");
        const url = editingId !== null
            ? "/api/animals/" + editingId
            : "/api/animals";

        try {
            const response = await fetch(url, {
                method: editingId !== null ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + session.access_token
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            if (!response.ok) {
                setError(result.error);
                return;
            }
            if (editingId !== null) {
                setAnimals(
                    animals.map((animal) =>
                        animal.id === editingId ? result : animal
                    )
                );
            } else {
                setAnimals([...animals, result]);
            }
            setEditingId(null);
            reset(emptyAnimal);
        } catch {
            setError("Unable to save animal.");
        }
    };

    // Fill form with selected animals info
    const handleEdit = (animal: DatabaseAnimal) => {
        setEditingId(animal.id);
        reset({
            name: animal.name,
            species: animal.species,
            exhibit: animal.exhibit,
            feeding_time: animal.feeding_time,
            description: animal.description
        });
    };

    // Delete an animal from database
    const handleDelete = async (id: string) => {

        if (!session || !isAdmin) return;
        setError("");

        try {
            const response = await fetch("/api/animals/" + id, {
                method: "DELETE",
                headers: {
                    Authorization: "Bearer " + session.access_token
                }
            });

            if (!response.ok) {
                const result = await response.json();
                setError(result.error);
                return;
            }

            setAnimals(
                animals.filter((animal) => animal.id !== id)
            );

            if (editingId === id) {
                setEditingId(null);
                reset(emptyAnimal);
            }

        } catch {
            setError("Unable to delete animal.");
        }
    };

    const inputStyle = "w-full border border-stone-300 rounded-lg px-4 py-3";
    const labelStyle = "block font-semibold text-green-800 mb-2";

    return (
        <div className="mt-12">

            <h2 className="text-3xl font-bold text-green-800 mb-3">
                Community Animals
            </h2>

            <p className="text-stone-600 mb-6">
                Discover animals submitted by our zoo community.
            </p>

            {isAdmin && (
                <p className="bg-green-100 text-green-800 rounded-lg p-4 mb-6">
                    Administrator Access
                </p>
            )}

            {/* Animal submission form */}
            {session ? (
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white rounded-xl shadow-md p-6 mb-8"
                    noValidate
                >

                    <h3 className="text-xl font-bold text-green-800 mb-6">
                        {editingId !== null ? "Edit Animal" : "Add an Animal"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label htmlFor="animalName" className={labelStyle}>
                                Animal Name
                            </label>
                            <input
                                id="animalName"
                                {...register("name")}
                                className={inputStyle}
                                placeholder="Animal name"
                            />
                            {errors.name && (
                                <p className="text-sm text-red-600">{errors.name.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="species" className={labelStyle}>
                                Species
                            </label>
                            <input
                                id="species"
                                {...register("species")}
                                className={inputStyle}
                                placeholder="Animal species"
                            />
                            {errors.species && (
                                <p className="text-sm text-red-600">{errors.species.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="exhibit" className={labelStyle}>
                                Exhibit
                            </label>
                            <input
                                id="exhibit"
                                {...register("exhibit")}
                                className={inputStyle}
                                placeholder="Animal exhibit"
                            />
                            {errors.exhibit && (
                                <p className="text-sm text-red-600">{errors.exhibit.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="feedingTime" className={labelStyle}>
                                Feeding Time
                            </label>
                            <input
                                id="feedingTime"
                                {...register("feeding_time")}
                                className={inputStyle}
                                placeholder="Animal feeding time"
                            />
                            {errors.feeding_time && (
                                <p className="text-sm text-red-600">{errors.feeding_time.message}</p>
                            )}
                        </div>

                    </div>

                    {/* Animal description */}
                    <div className="mt-5">
                        <label htmlFor="description" className={labelStyle}>
                            Description
                        </label>
                        <textarea
                            id="description"
                            {...register("description")}
                            className={inputStyle}
                            rows={4}
                            placeholder="Tell us about this animal..."
                        />
                        {errors.description && (
                            <p className="text-sm text-red-600">{errors.description.message}</p>
                        )}
                    </div>

                    <div className="flex gap-3 mt-6">

                        <button
                            type="submit"
                            disabled={isSubmitting || loading}
                            className="flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700 cursor-pointer disabled:opacity-50"
                        >
                            <Plus size={20} />
                            {editingId !== null ? "Save Changes" : "Add Animal"}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingId(null);
                                    reset(emptyAnimal);
                                }}
                                className="bg-stone-200 px-6 py-3 rounded-lg cursor-pointer"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            ) : (
                <div className="bg-white rounded-xl shadow p-6 mb-8">
                    <p className="text-stone-600 mb-4">
                        Log in to add animal info
                    </p>

                    <Link
                        href="/login"
                        className="inline-block bg-green-800 text-white px-5 py-2 rounded-lg"
                    >
                        Log in
                    </Link>
                </div>
            )}

            {error && (
                <p className="text-red-600 mb-6">{error}</p>
            )}

            {loading && (
                <p className="text-green-800 mb-6">Loading community animals...</p>
            )}

            {!loading && !error && animals.length === 0 && (
                <p className="text-stone-600 mb-6">
                    No community animals have been submitted
                </p>
            )}

            {/* Display database animals */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {animals.map((animal) => (
                    <article
                        key={animal.id}
                        className="bg-white rounded-xl shadow-md overflow-hidden"
                    >

                        <div className="bg-green-800 text-white p-5">
                            <h3 className="text-xl font-bold">{animal.name}</h3>
                            <p className="italic text-green-100">
                                {animal.species}
                            </p>
                        </div>

                        <div className="p-5 space-y-3">

                            <p><strong>Exhibit:</strong> {animal.exhibit}</p>
                            <p><strong>Feeding Time:</strong> {animal.feeding_time}</p>
                            <p>{animal.description}</p>

                            {/* Administrator controls */}
                            {isAdmin && (
                                <div className="flex gap-3 pt-4">

                                    <button
                                        onClick={() => handleEdit(animal)}
                                        className="flex items-center gap-2 bg-amber-400 px-4 py-2 rounded-lg cursor-pointer"
                                    >
                                        <Pencil size={18} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(animal.id)}
                                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg cursor-pointer"
                                    >
                                        <Trash2 size={18} />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default AnimalForm;

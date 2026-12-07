
"use client";

import { useContext, useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "./AuthProvider";
import { zooAnimalSchema, ZooAnimalInput } from "../lib/zooAnimalSchema";
import { createZooAnimal, deleteZooAnimal, getZooAnimals, updateZooAnimal } from "../lib/zooAnimals";
import { ZooAnimal } from "../data/types";

const EMPTY_FORM: ZooAnimalInput = {
  name: "",
  species: "",
  exhibit: "",
  feeding_time: "",
  image_url: "",
  description: "",
  on_display: true,
};

const AdminAnimalManager = () => {
  const { session } = useContext(AuthContext);
  const accessToken = session?.access_token ?? "";

  const [animals, setAnimals] = useState<ZooAnimal[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState<ZooAnimal | null>(null);
  const [message, setMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ZooAnimalInput>({
    resolver: zodResolver(zooAnimalSchema),
    defaultValues: EMPTY_FORM,
  });

  /* ---------- Load every animal (admins receive hidden ones too) ---------- */
  useEffect(() => {
    if (!accessToken) return;

    (async () => {
      try {
        setAnimals(await getZooAnimals(accessToken));
      } catch (error) {
        setServerError(error instanceof Error ? error.message : "Failed to load animals");
      } finally {
        setLoaded(true);
      }
    })();
    // Token refreshes shouldn't reload the list; only the first token matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!accessToken]);

  /* ---------- Form actions ---------- */
  const startEdit = (animal: ZooAnimal) => {
    setEditing(animal);
    setMessage("");
    setServerError("");
    reset({
      name: animal.name,
      species: animal.species,
      exhibit: animal.exhibit,
      feeding_time: animal.feeding_time,
      image_url: animal.image_url,
      description: animal.description,
      on_display: animal.on_display,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditing(null);
    setServerError("");
    reset(EMPTY_FORM);
  };

  // Add (POST) a new animal, or save (PUT) changes to the one being edited
  const onSave: SubmitHandler<ZooAnimalInput> = async (input) => {
    setServerError("");
    setMessage("");

    try {
      if (editing) {
        const updated = await updateZooAnimal(accessToken, editing.id, input);
        setAnimals((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
        setMessage(`Saved changes to ${updated.name}.`);
      } else {
        const created = await createZooAnimal(accessToken, input);
        setAnimals((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
        setMessage(`Added ${created.name}.`);
      }

      setEditing(null);
      reset(EMPTY_FORM);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong");
    }
  };

  // Remove (DELETE) an animal after confirming
  const onDelete = async (animal: ZooAnimal) => {
    if (!window.confirm(`Delete ${animal.name}? This can't be undone.`)) return;

    setServerError("");
    setMessage("");

    try {
      await deleteZooAnimal(accessToken, animal.id);
      setAnimals((prev) => prev.filter((a) => a.id !== animal.id));
      if (editing?.id === animal.id) cancelEdit();
      setMessage(`Deleted ${animal.name}.`);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong");
    }
  };

  return (
    <div className="space-y-8">

      {/* Add / edit form */}
      <form
        onSubmit={handleSubmit(onSave)}
        className="bg-white rounded-xl border border-[#D6CFC1] p-6 shadow-sm"
      >
        <h3 className="text-lg font-bold fg-primary mb-4">
          {editing ? `Editing ${editing.name}` : "Add an animal"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Name</label>
            <input {...register("name")} className="form-field" placeholder="e.g. Red Panda" />
            {errors.name && <p className="form-error">{errors.name.message}</p>}
          </div>

          <div>
            <label className="form-label">Species</label>
            <input {...register("species")} className="form-field" placeholder="e.g. Ailurus fulgens" />
            {errors.species && <p className="form-error">{errors.species.message}</p>}
          </div>

          <div>
            <label className="form-label">Exhibit</label>
            <input {...register("exhibit")} className="form-field" placeholder="e.g. Himalayan Highlands" />
            {errors.exhibit && <p className="form-error">{errors.exhibit.message}</p>}
          </div>

          <div>
            <label className="form-label">Feeding time</label>
            <input {...register("feeding_time")} className="form-field" placeholder="e.g. Daily at 2:00 PM" />
            {errors.feeding_time && <p className="form-error">{errors.feeding_time.message}</p>}
          </div>
        </div>

        <div className="mt-4">
          <label className="form-label">Image address (optional)</label>
          <input {...register("image_url")} className="form-field" placeholder="https://..." />
          {errors.image_url && <p className="form-error">{errors.image_url.message}</p>}
        </div>

        <div className="mt-4">
          <label className="form-label">Description</label>
          <textarea {...register("description")} rows={3} className="form-field" />
          {errors.description && <p className="form-error">{errors.description.message}</p>}
        </div>

        <label className="mt-4 flex items-center gap-2 text-sm text-[#5D5148]">
          <input type="checkbox" {...register("on_display")} />
          On display (visible to visitors)
        </label>

        {serverError && <p className="text-sm text-red-600 mt-3">{serverError}</p>}
        {message && <p className="text-sm text-[#2E7D32] mt-3">{message}</p>}

        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#2E7D32] px-5 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : editing ? "Save changes" : "Add animal"}
          </button>

          {editing && (
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-lg bg-[#FFB300] px-5 py-2 font-semibold text-[#3E342E] hover:bg-[#E6A100] transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Existing animals */}
      <section>
        <h3 className="text-lg font-bold fg-primary mb-3">All animals ({animals.length})</h3>

        {!loaded && <p>Loading animals...</p>}
        {loaded && animals.length === 0 && (
          <p className="text-[#5D5148]">No animals yet. Add the first one above!</p>
        )}

        <ul className="space-y-3">
          {animals.map((animal) => (
            <li
              key={animal.id}
              className="bg-white rounded-xl border border-[#D6CFC1] p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <p className="font-bold text-[#3E342E]">
                  {animal.name}
                  {!animal.on_display && (
                    <span className="ml-2 bg-[#FFF3D6] text-[#8D6E63] text-xs font-semibold px-2 py-0.5 rounded-full">
                      Hidden
                    </span>
                  )}
                </p>
                <p className="text-sm text-[#5D5148]">
                  {[animal.species, animal.exhibit].filter(Boolean).join(" · ") || "No details yet"}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(animal)}
                  className="rounded-lg bg-[#2E7D32] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(animal)}
                  className="rounded-lg bg-red-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminAnimalManager;

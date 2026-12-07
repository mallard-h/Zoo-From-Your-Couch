
"use client";

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import ZooAnimalCard from "./ZooAnimalCard";
import { getZooAnimals } from "../lib/zooAnimals";
import { ZooAnimal } from "../data/types";

const ZooAnimals = () => {
  const { session, loading: sessionLoading } = useContext(AuthContext);
  const [animals, setAnimals] = useState<ZooAnimal[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const accessToken = session?.access_token;

  useEffect(() => {
    // Wait until we know whether someone is logged in so we only fetch once with the right token
    if (sessionLoading) return;

    (async () => {
      try {
        setAnimals(await getZooAnimals(accessToken));
        setError("");
      } catch {
        setError("Unable to load the zoo's animals.");
      } finally {
        setLoaded(true);
      }
    })();
  }, [accessToken, sessionLoading]);

  return (
    <section className="max-w-7xl mx-auto w-full p-6">
      <h2 className="text-2xl font-bold fg-primary mb-4">Meet Our Animals</h2>

      {!loaded && <p>Rounding up the animals...</p>}

      {error && <p className="form-error">{error}</p>}

      {loaded && !error && animals.length === 0 && (
        <p className="text-[#5D5148]">No animals on display yet. Check back soon!</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {animals.map((animal) => (
          <ZooAnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </section>
  );
};

export default ZooAnimals;

import { useEffect, useState } from "react";

function GardenAnimals() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadAnimals() {
      try {
        const response = await fetch("/api/animals", { signal: controller.signal });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        setData(result);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof SyntaxError ? "Could not load the animals." : error.message);
        }
      }
    }

    loadAnimals();
    return () => controller.abort();
  }, []);

  return (
    <section className="container mt-5" id="animals" aria-labelledby="animals-title">
      <h2 className="h4 mb-3" id="animals-title">Animals in the Garden</h2>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p role="status">Loading animals...</p>}
      {data && (
        <>
          {data.animals.length < data.expected && (
            <p role="status">
              Showing {data.animals.length} of {data.expected} animals. Some data is temporarily unavailable.
            </p>
          )}
          <div className="row g-3">
            {data.animals.map((animal) => (
              <div className="col-12 col-md-6 col-lg-4" key={animal.name}>
                <article className="category-card bg-white text-dark rounded p-3 h-100">
                  <h3 className="fw-normal mb-2">{animal.name}</h3>
                  {animal.scientificName && <p className="fst-italic mb-2">{animal.scientificName}</p>}
                  {animal.diet && <p className="mb-1"><strong>Diet</strong> {animal.diet}</p>}
                  {animal.habitat && <p className="mb-0"><strong>Habitat</strong> {animal.habitat}</p>}
                </article>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default GardenAnimals;

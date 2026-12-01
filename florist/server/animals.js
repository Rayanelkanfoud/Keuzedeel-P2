const animalNames = [
  "Hedgehog", "Red Fox", "Rabbit", "Robin",
  "Common Frog", "Bumblebee", "Ladybug", "Snail",
];

async function fetchAnimal(name, apiKey) {
  const url = new URL("https://api.api-ninjas.com/v1/animals");
  url.searchParams.set("name", name);
  const response = await fetch(url, {
    headers: { "X-Api-Key": apiKey },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`API Ninjas HTTP ${response.status}`);

  const matches = await response.json();
  const animal = matches.find((item) => item.name.toLowerCase() === name.toLowerCase())
    ?? matches[0];
  if (!animal) throw new Error("Animal not found");

  return {
    name: animal.name,
    scientificName: animal.taxonomy?.scientific_name,
    diet: animal.characteristics?.diet,
    habitat: animal.characteristics?.habitat,
  };
}

export function createAnimalsHandler() {
  let pending;
  let cached;

  return async (apiKey) => {
    if (!apiKey) {
      return Response.json({ error: "The animal API key is missing on the server." }, { status: 503 });
    }

    if (cached?.expiresAt > Date.now()) return Response.json(cached.data);

    pending ??= Promise.allSettled(animalNames.map((name) => fetchAnimal(name, apiKey)))
      .then((results) => {
        const animals = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => result.value);
        const data = { animals, expected: animalNames.length };
        const cacheTime = animals.length === animalNames.length ? 3600000 : 60000;
        cached = { data, expiresAt: Date.now() + cacheTime };
        return data;
      })
      .finally(() => { pending = undefined; });

    return Response.json(await pending);
  };
}

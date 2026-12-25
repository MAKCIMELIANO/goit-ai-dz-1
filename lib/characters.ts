const CHARACTERS_URL = "https://rickandmortyapi.com/api/character";

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

type CharactersResponse = {
  results: Character[];
};

export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(CHARACTERS_URL);

  if (!response.ok) {
    throw new Error("Failed to load characters");
  }

  const data = (await response.json()) as CharactersResponse;
  return data.results;
}

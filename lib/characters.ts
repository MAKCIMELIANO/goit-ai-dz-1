const CHARACTERS_URL = "https://rickandmortyapi.com/api/character";

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
  image: string;
};

type CharactersResponse = {
  results: Character[];
};

export async function fetchCharacters(name?: string): Promise<Character[]> {
  const trimmedName = name?.trim() ?? "";
  const url =
    trimmedName === ""
      ? CHARACTERS_URL
      : `${CHARACTERS_URL}/?name=${encodeURIComponent(trimmedName)}`;

  const response = await fetch(url);

  if (response.status === 404 && trimmedName !== "") {
    return [];
  }

  if (!response.ok) {
    throw new Error("Failed to load characters");
  }

  const data = (await response.json()) as CharactersResponse;
  return data.results;
}

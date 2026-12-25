"use client";

import { useEffect, useState } from "react";
import { CharacterCard } from "@/components/character-card";
import { fetchCharacters, type Character } from "@/lib/characters";

export function Catalog() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadCharacters() {
      try {
        const results = await fetchCharacters();

        if (!isCancelled) {
          setCharacters(results);
          setErrorMessage(null);
        }
      } catch {
        if (!isCancelled) {
          setCharacters([]);
          setErrorMessage("Не вдалося завантажити персонажів.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadCharacters();

    return () => {
      isCancelled = true;
    };
  }, []);

  if (isLoading) {
    return (
      <p className="text-center text-lg text-zinc-700 dark:text-zinc-300">
        Завантаження...
      </p>
    );
  }

  if (errorMessage) {
    return (
      <p className="text-center text-lg text-red-600 dark:text-red-400">
        {errorMessage}
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {characters.map((character, index) => (
        <li key={character.id} className="h-full">
          <CharacterCard character={character} eagerImage={index < 4} />
        </li>
      ))}
    </ul>
  );
}

"use client";

import { FormEvent, KeyboardEvent, useEffect, useState } from "react";
import { CharacterCard } from "@/components/character-card";
import { CharacterModal } from "@/components/character-modal";
import { fetchCharacters, type Character } from "@/lib/characters";

export function Catalog() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );

  useEffect(() => {
    let isCancelled = false;

    async function loadCharacters() {
      setIsLoading(true);

      try {
        const results = await fetchCharacters(submittedQuery);

        if (!isCancelled) {
          setCharacters(results);
          setErrorMessage(null);
          setSelectedCharacter(null);
        }
      } catch {
        if (!isCancelled) {
          setCharacters([]);
          setErrorMessage("Не вдалося завантажити персонажів.");
          setSelectedCharacter(null);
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
  }, [submittedQuery]);

  function submitSearch() {
    setSubmittedQuery(query.trim());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitSearch();
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submitSearch();
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={handleSubmit}
      >
        <label className="flex flex-1 flex-col gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Пошук за ім’ям
          <input
            type="search"
            name="name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Наприклад, Rick"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base font-normal text-zinc-950 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-zinc-950 px-4 py-2 text-base font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Шукати
        </button>
      </form>

      {isLoading ? (
        <p className="text-center text-lg text-zinc-700 dark:text-zinc-300">
          Завантаження...
        </p>
      ) : errorMessage ? (
        <p className="text-center text-lg text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      ) : characters.length === 0 ? (
        <p className="text-center text-lg text-zinc-700 dark:text-zinc-300">
          Нічого не знайдено.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {characters.map((character, index) => (
            <li key={character.id} className="h-full">
              <CharacterCard
                character={character}
                eagerImage={index < 4}
                onSelect={setSelectedCharacter}
              />
            </li>
          ))}
        </ul>
      )}

      <CharacterModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
      />
    </div>
  );
}

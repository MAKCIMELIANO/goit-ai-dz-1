import Image from "next/image";
import type { KeyboardEvent } from "react";
import type { Character } from "@/lib/characters";

type CharacterCardProps = {
  character: Character;
  eagerImage?: boolean;
  onSelect: (character: Character) => void;
};

export function CharacterCard({
  character,
  eagerImage = false,
  onSelect,
}: CharacterCardProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(character);
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(character)}
      onKeyDown={handleKeyDown}
      className="flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="relative aspect-square w-full shrink-0">
        <Image
          src={character.image}
          alt={character.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading={eagerImage ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2
          className="line-clamp-2 min-h-14 text-lg font-semibold text-zinc-950 dark:text-zinc-50"
          title={character.name}
        >
          {character.name}
        </h2>
        <p
          className="truncate text-sm text-zinc-600 dark:text-zinc-400"
          title={`Статус: ${character.status}`}
        >
          Статус: {character.status}
        </p>
        <p
          className="truncate text-sm text-zinc-600 dark:text-zinc-400"
          title={`Вид: ${character.species}`}
        >
          Вид: {character.species}
        </p>
      </div>
    </article>
  );
}

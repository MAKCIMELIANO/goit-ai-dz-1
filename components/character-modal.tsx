"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Character } from "@/lib/characters";

type CharacterModalProps = {
  character: Character | null;
  onClose: () => void;
};

function getDisplayText(value: string | null | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function DetailRow({ label, value }: { label: string; value: string | null }) {
  if (!value) {
    return null;
  }

  return (
    <p className="text-sm text-zinc-600 dark:text-zinc-400">
      {label}: {value}
    </p>
  );
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (character) {
      if (!dialog.open) {
        dialog.showModal();
      }
      return;
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [character]);

  useEffect(() => {
    const dialog = dialogRef.current;

    return () => {
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    if (!character) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [character, onClose]);

  const name = getDisplayText(character?.name);
  const status = getDisplayText(character?.status);
  const species = getDisplayText(character?.species);
  const gender = getDisplayText(character?.gender);
  const origin = getDisplayText(character?.origin?.name);
  const location = getDisplayText(character?.location?.name);
  const type = getDisplayText(character?.type);
  const image = getDisplayText(character?.image);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={name ? "character-modal-title" : undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="m-auto max-h-[90vh] w-[min(100%-2rem,28rem)] overflow-hidden rounded-xl border border-zinc-200 bg-white p-0 text-zinc-950 shadow-sm backdrop:bg-black/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
    >
      {character ? (
        <div className="flex max-h-[90vh] flex-col overflow-y-auto">
          {image && name ? (
            <div className="relative aspect-square w-full shrink-0">
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, 28rem"
                loading="eager"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-3 p-4">
            {name ? (
              <h2
                id="character-modal-title"
                className="text-lg font-semibold text-zinc-950 dark:text-zinc-50"
              >
                {name}
              </h2>
            ) : null}
            <div className="flex flex-col gap-1">
              <DetailRow label="Статус" value={status} />
              <DetailRow label="Вид" value={species} />
              <DetailRow label="Стать" value={gender} />
              <DetailRow label="Походження" value={origin} />
              <DetailRow label="Локація" value={location} />
              <DetailRow label="Тип" value={type} />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="self-end rounded-lg bg-zinc-950 px-4 py-2 text-base font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Закрити
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

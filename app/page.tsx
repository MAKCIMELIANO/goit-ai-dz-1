import { Catalog } from "@/components/catalog";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Каталог персонажів «Рік і Морті»
          </h1>
          <ThemeToggle />
        </div>
        <Catalog />
      </main>
    </div>
  );
}

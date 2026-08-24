import { MoonIcon, SunIcon } from "@/components/ui/icons";

export function ThemeToggle() {
  return (
    <button
      id="theme-toggle"
      type="button"
      className="grid size-11 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label="Promeni svetlu ili tamnu temu"
    >
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </button>
  );
}

import { useTheme } from "../../hooks/use-theme";
import { MoonIcon } from "./icons/moon-icon";
import { SunIcon } from "./icons/sun-icon";

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();

  return (
    <button
      className="flex items-center justify-center h-12 w-12 tablet:h-16 tablet:w-16"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "light" ? (
        <SunIcon className="h-6 w-6 text-foreground" />
      ) : (
        <MoonIcon className="h-6 w-6 text-foreground" />
      )}
    </button>
  );
};

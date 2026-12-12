import { useTheme } from "./hooks/use-theme";

const App = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div>
      iVintage{" "}
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Change theme</button>
    </div>
  );
};

export default App;

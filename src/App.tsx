import { Route, Routes } from "react-router";
import { HomePage } from "./modules/HomePage/home-page";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
};

export default App;

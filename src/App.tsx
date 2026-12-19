import { Route, Routes } from "react-router";
import { HomePage } from "./modules/HomePage/home-page";
import { Header } from "./modules/shared/header";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      </main>
    </>
  );
};

export default App;

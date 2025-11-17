import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ListStudent from "./pages/ListStudent";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ListFaculties from "./pages/ListFaculties";
import Layout from "./pages/Layout";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/students" element={<ListStudent />} />
            <Route path="/faculteis" element={<ListFaculties />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

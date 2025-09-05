import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
};

export default App;

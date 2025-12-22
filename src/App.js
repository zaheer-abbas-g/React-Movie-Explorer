import React, { useState } from "react";
import "./App.css";
import Home from "./Component/Home";
import FooterBar from "./Component/FooterBar";
import MovieDetail from "./Component/MovieDetail";
import NaveBar from "./Component/NaveBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [searchQuery, setSearchQuery] = useState("avengers");

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">

        {/* ✅ PASS FUNCTION */}
        <NaveBar onSearch={handleSearch} />

        <main className="pt-16 flex-grow">
          <Routes>
            <Route path="/" element={<Home searchQuery={searchQuery} />} />
            <Route path="/home" element={<Home searchQuery={searchQuery} />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
          </Routes>
        </main>

        <FooterBar />
      </div>
    </BrowserRouter>
  );
}

export default App;

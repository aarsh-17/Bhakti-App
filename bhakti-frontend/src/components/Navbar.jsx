import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className="bg-orange-500 text-white p-4 shadow-md flex flex-col md:flex-row md:justify-between md:items-center gap-3">
      
      {/* Logo */}
      <div
        onClick={() => navigate("/home")}
        className="w-[50px] h-[50px] bg-yellow-300 rounded-full flex items-center justify-center text-2xl cursor-pointer"
      >
        🕉
      </div>

      {/* Search */}
      <div className="flex gap-2 w-full md:w-auto">
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search bhajans, artists..."
          className="px-4 py-2 rounded-full text-black w-full md:w-80 outline-none"
        />
        <button
          className="bg-amber-400 px-4 py-2 rounded-full hover:bg-amber-500"
          onClick={() => onSearch(query)}
        >
          Search
        </button>
      </div>

      {/* Playlist Button */}
      <button
        onClick={() => navigate("/playlists")}
        className="bg-white text-orange-500 px-4 py-2 rounded-full font-semibold hover:bg-orange-100"
      >
        🎵 Playlists
      </button>
    </div>
  );
}
import { useState } from "react";
import { Navigate } from "react-router-dom";
export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // send to parent
  };

  return (
    <div className="bg-saffron text-white p-4 shadow-md flex flex-col md:flex-row md:justify-between md:items-center gap-3">
      
      <div className="w-[50px] h-[50px] bg-yellow-300 rounded-full flex items-center justify-center text-white text-2xl">
        <button> 🕉</button>
      </div>


      {/* Search Bar */}
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search bhajans, artists..."
        className="px-4 py-2 border-2 border-amber-50 rounded-full text-white w-full md:w-80 outline-none focus:ring-2 focus:ring-yellow-300"
      />
    </div>
  );
}
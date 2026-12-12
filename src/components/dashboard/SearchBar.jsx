import { useState } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() !== "") {
      onSearch(city);
    }
  };

  return (
    <div
className="
bg-white/5
backdrop-blur-lg
border border-white/10
rounded-2xl
p-6
shadow-xl
hover:shadow-cyan-500/20
transition-all
duration-300
"
>
      <h2 className="text-2xl font-bold text-white mb-4">
        Search a City
      </h2>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl bg-slate-800 text-white outline-none border border-slate-700"
        />

        <button
          onClick={handleSearch}
          className="
bg-cyan-500
hover:bg-cyan-400
transition
px-7
rounded-xl
text-white
"
        >
          <FaSearch />
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
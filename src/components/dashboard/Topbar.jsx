import { FaBell, FaUserCircle } from "react-icons/fa";

function Topbar({ city }) {
  return (
    <div className="flex justify-between items-center
    bg-white/5 backdrop-blur-lg
    border border-white/10
    rounded-2xl
    p-6
    shadow-xl
    mb-8">

      <div>
        <h1 className="text-4xl font-bold text-white">
          🌍 Digital Twin Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          {city
            ? `Monitoring ${city}`
            : "Search a city to begin"}
        </p>
      </div>

      <div className="flex gap-6 items-center">

        <div className="relative">

          <FaBell className="text-cyan-400 text-2xl"/>

          <span className="absolute -top-2 -right-2
          bg-red-500
          w-4
          h-4
          rounded-full"></span>

        </div>

        <FaUserCircle className="text-white text-5xl"/>

      </div>

    </div>
  );
}

export default Topbar;
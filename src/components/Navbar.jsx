import { FaCity } from "react-icons/fa";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <div className="flex items-center gap-3">
          <div className="bg-cyan-500 p-2 rounded-xl">
            <FaCity className="text-white text-xl" />
          </div>

          <div>
            <h1 className="text-white text-2xl font-bold">
              CityTwin AI
            </h1>

            <p className="text-slate-400 text-sm">
              Smart Digital Twin Platform
            </p>
          </div>
        </div>

        <ul className="hidden md:flex gap-8 text-slate-300 font-medium">
  <li>
    <Link to="/" className="hover:text-cyan-400 transition">
      Home
    </Link>
  </li>

  <li>
    <Link to="/dashboard" className="hover:text-cyan-400 transition">
      Dashboard
    </Link>
  </li>

 

  <li>
    <Link to="/analytics" className="hover:text-cyan-400 transition">
      Analytics
    </Link>
  </li>

  <li>
    <Link to="/assistant" className="hover:text-cyan-400 transition">
      AI Assistant
    </Link>
  </li>
</ul>

      </div>
    </nav>
  );
}

export default Navbar;
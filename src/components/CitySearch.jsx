import { FaSearchLocation } from "react-icons/fa";

function CitySearch() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-5xl mx-auto px-8 text-center">

        <h2 className="text-5xl font-bold text-white mb-5">
          Explore Any City
        </h2>

        <p className="text-slate-400 mb-10 text-lg">
          Search for any city and explore its digital twin with live data.
        </p>

        <div className="flex justify-center">

          <div className="flex w-full md:w-2/3 bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">

            <input
              type="text"
              placeholder="Search for a city..."
              className="flex-1 bg-transparent px-6 py-5 text-white outline-none"
            />

            <button className="bg-cyan-500 hover:bg-cyan-400 px-8 text-white">
              <FaSearchLocation />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CitySearch;
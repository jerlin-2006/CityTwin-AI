import { useState, useContext } from "react";

import Topbar from "../components/dashboard/Topbar";
import SearchBar from "../components/dashboard/SearchBar";
import WeatherCard from "../components/dashboard/WeatherCard";
import InfoCards from "../components/dashboard/InfoCards";
import CityMap from "../components/dashboard/CityMap";
import AlertPanel from "../components/dashboard/AlertPanel";
import AIInsights from "../components/dashboard/AIInsights";
import { getWeather } from "../services/weatherService";
import { WeatherContext } from "../context/WeatherContext";

function Dashboard() {
  const { weather, setWeather } = useContext(WeatherContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");

    const data = await getWeather(city);

    if (data) {
      setWeather(data);
    } else {
      setError("City not found. Please check the spelling.");
    }

    setLoading(false);
  };

  return (
    <>
      <Topbar city={weather?.city} />

      <SearchBar onSearch={handleSearch} />

      {loading && (
        <div className="mt-6 bg-cyan-500/10 border border-cyan-400 rounded-xl p-4 text-cyan-300">
          ⏳ Fetching live city data...
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-500/10 border border-red-400 rounded-xl p-4 text-red-300">
          ❌ {error}
        </div>
      )}

      <div className="mt-8">
        <InfoCards weather={weather} />
      </div>

      <div className="mt-8">
  <CityMap location={weather} />
</div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <AlertPanel weather={weather} />

        <AIInsights weather={weather} />
      </div>
    </>
  );
}

export default Dashboard;
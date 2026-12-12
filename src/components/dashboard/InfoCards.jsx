import {
  FaCloudSun,
  FaWind,
  FaMapMarkerAlt,
  FaClock,
  FaSmog,
} from "react-icons/fa";

function InfoCards({ weather }) {
  if (!weather) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

      <div className="
bg-white/5
backdrop-blur-lg
rounded-2xl
p-5
border
border-white/10
shadow-xl
hover:scale-105
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-cyan-500/20
transition-all
duration-300

">
        <FaCloudSun className="text-yellow-400 text-3xl mb-3" />
        <p className="text-slate-400">Temperature</p>
        <h2 className="text-3xl font-bold text-white">
          {weather.temperature}°C
        </h2>
      </div>

      <div className="
bg-white/5
backdrop-blur-lg
rounded-2xl
p-5
border
border-white/10
shadow-xl
hover:scale-105
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-cyan-500/20
transition-all
duration-300
">
        <FaWind className="text-cyan-400 text-3xl mb-3" />
        <p className="text-slate-400">Wind Speed</p>
        <h2 className="text-3xl font-bold text-white">
          {weather.windspeed} km/h
        </h2>
      </div>

      <div className="
bg-white/5
backdrop-blur-lg
rounded-2xl
p-5
border
border-white/10
shadow-xl
hover:scale-105
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-cyan-500/20
transition-all
duration-300
">
        <FaMapMarkerAlt className="text-red-400 text-3xl mb-3" />
        <p className="text-slate-400">Coordinates</p>
        <h2 className="text-lg text-white">
          {weather.latitude.toFixed(2)}, {weather.longitude.toFixed(2)}
        </h2>
      </div>

      

<div className="
bg-white/5
backdrop-blur-lg
rounded-2xl
p-5
border
border-white/10
shadow-xl
hover:scale-105
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-cyan-500/20
transition-all
duration-300
">
   
  <FaSmog className="text-purple-400 text-3xl mb-3" />

  <p className="text-slate-400">Air Quality</p>

  <h2 className="text-3xl font-bold text-white">
    {weather.aqi}
  </h2>

  <p className="text-green-400 mt-2">
    {weather.aqi <= 50
      ? "Good"
      : weather.aqi <= 100
      ? "Moderate"
      : weather.aqi <= 150
      ? "Unhealthy"
      : "Poor"}
  </p>
</div>
    </div>
  );
}

export default InfoCards;
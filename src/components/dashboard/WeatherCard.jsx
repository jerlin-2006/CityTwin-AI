function WeatherCard({ weather }) {
  return (
    <div
className="
bg-white/5
backdrop-blur-lg
border border-white/10
rounded-2xl
p-6
shadow-xl
hover:scale-105
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-cyan-500/20
transition-all
duration-300
"
>
      <h2 className="text-2xl font-bold text-white mb-5">
        🌤 Current Weather
      </h2>

      {weather ? (
        <>
          <h3 className="text-cyan-400 text-2xl">
            {weather.city}, {weather.country}
          </h3>

          <p className="text-5xl font-bold text-white mt-5">
            {weather.temperature}°C
          </p>

          <p className="text-slate-300 mt-4">
            💨 Wind Speed: {weather.windspeed} km/h
          </p>
        </>
      ) : (
        <p className="text-slate-400">
          Search any city to view live weather.
        </p>
      )}
    </div>
  );
}

export default WeatherCard;
function RainPrediction({ weather }) {
  if (!weather) return null;

  const rain = weather.rainChance;

  let color = "";
  let message = "";

  if (rain <= 20) {
    color = "bg-green-500";
    message = "☀️ No rain expected today.";
  } else if (rain <= 50) {
    color = "bg-yellow-500";
    message = "🌤 Slight chance of rain.";
  } else if (rain <= 80) {
    color = "bg-blue-500";
    message = "🌦 Rain is likely today.";
  } else {
    color = "bg-cyan-500";
    message = "⛈ Heavy rain expected. Carry an umbrella!";
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

      <h2 className="text-white text-2xl font-bold mb-6">
        ☔ Rain Prediction
      </h2>

      <p className="text-slate-400 mb-2">
        Chance of Rain
      </p>

      <p className="text-6xl font-bold text-white">
        {rain}%
      </p>

      <div className="w-full bg-slate-700 rounded-full h-4 mt-8 overflow-hidden">

        <div
          className={`${color} h-4 rounded-full`}
          style={{ width: `${rain}%` }}
        />

      </div>

      <p className="text-cyan-300 text-lg mt-6">
        {message}
      </p>

    </div>
  );
}

export default RainPrediction;
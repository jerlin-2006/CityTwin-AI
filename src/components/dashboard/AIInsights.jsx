function AIInsights({ weather }) {

  if (!weather) {
    return (<div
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
        <h2 className="text-white text-2xl font-bold">
          🤖 AI Insights
        </h2>

        <p className="text-slate-400 mt-4">
          Search a city to generate AI recommendations.
        </p>
      </div>
    );
  }

 let insights = [];

// Temperature
if (weather.temperature >= 35) {
  insights.push("🔥 Very hot weather. Stay hydrated.");
} else if (weather.temperature >= 25) {
  insights.push("☀️ Warm weather. Light clothing is recommended.");
} else if (weather.temperature >= 15) {
  insights.push("😊 Pleasant weather.");
} else if (weather.temperature >= 5) {
  insights.push("🧥 Cool weather. Carry a light jacket.");
} else {
  insights.push("❄️ Very cold weather.");
}

// AQI
if (weather.aqi <= 50) {
  insights.push("🌿 Air quality is Good.");
} else if (weather.aqi <= 100) {
  insights.push("🌫️ Air quality is Moderate.");
} else if (weather.aqi <= 150) {
  insights.push("😷 Air quality is Unhealthy for sensitive groups.");
} else {
  insights.push("🚨 Air quality is Poor.");
}

// Wind
if (weather.windspeed >= 35) {
  insights.push("💨 Strong winds expected.");
} else if (weather.windspeed >= 20) {
  insights.push("🌬️ Moderate winds.");
} else {
  insights.push("🍃 Calm wind conditions.");
}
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
">
      <h2 className="text-white text-2xl font-bold mb-4">
        🤖 AI Insights
      </h2>

      <div className="space-y-3">
  {insights.map((item, index) => (
    <p
      key={index}
      className="text-white text-lg leading-relaxed"
    >
      {item}
    </p>
  ))}
</div>
    </div>
  );
}

export default AIInsights;
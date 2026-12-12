import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function AQIChart({ weather }) {
  if (!weather) return null;

  const maxAQI = 200;

  const value = Math.min(weather.aqi, maxAQI);

  const data = [
    { name: "AQI", value },
    { name: "Remaining", value: maxAQI - value },
  ];

  let status = "";
  let color = "";
  let recommendation = "";

  if (weather.aqi <= 50) {
    status = "🟢 Good";
    color = "#22c55e";
    recommendation = "Air quality is excellent for outdoor activities.";
  } else if (weather.aqi <= 100) {
    status = "🟡 Moderate";
    color = "#eab308";
    recommendation = "Air quality is acceptable for most people.";
  } else if (weather.aqi <= 150) {
    status = "🟠 Unhealthy";
    color = "#f97316";
    recommendation = "Limit prolonged outdoor activities.";
  } else {
    status = "🔴 Poor";
    color = "#ef4444";
    recommendation = "Avoid outdoor activities if possible.";
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

      <h2 className="text-white text-2xl font-bold mb-4">
        🌫 Air Quality Index
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={66}
            outerRadius={85}
            cy="42%"
            startAngle={90}
            endAngle={-270}
          >
            <Cell fill={color} />
            <Cell fill="#334155" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="text-center -mt-8">

        <p className="text-5xl font-bold text-white">
          {weather.aqi}
        </p>

        <p
          className="text-lg font-semibold mt-2"
          style={{ color }}
        >
          {status}
        </p>

        <div className="mt-5 w-full bg-slate-700 rounded-full h-3 overflow-hidden">

          <div
            className="h-3 rounded-full"
            style={{
              width: `${(value / maxAQI) * 100}%`,
              backgroundColor: color,
            }}
          />

        </div>

        <p className="text-slate-400 text-sm mt-4">
          {recommendation}
        </p>

      </div>

    </div>
  );
}

export default AQIChart;
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function TemperatureChart({ weather }) {
  if (!weather?.hourly) return null;

  // Show every 4th hour so the chart stays readable
  const data = weather.hourly.time
    .map((time, index) => ({
      time: new Date(time).getHours() + ":00",
      temperature: weather.hourly.temperature[index],
    }))
    .filter((_, index) => index % 4 === 0);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

      <h2 className="text-2xl text-white font-bold mb-2">
        🌡 Temperature Trend (24 Hours)
      </h2>

      <p className="text-slate-400 mb-6">
        Live hourly forecast
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis dataKey="time" stroke="#cbd5e1" />

          <YAxis stroke="#cbd5e1" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#06b6d4"
            strokeWidth={3}
            dot={false}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default TemperatureChart;
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function WindChart({ weather }) {
  if (!weather?.hourly) return null;

  const data = weather.hourly.time
    .map((time, index) => ({
      time: new Date(time).getHours() + ":00",
      wind: weather.hourly.wind[index],
    }))
    .filter((_, index) => index % 4 === 0);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">

      <h2 className="text-2xl text-white font-bold mb-2">
        💨 Wind Speed Trend (24 Hours)
      </h2>

      <p className="text-slate-400 mb-6">
        Live hourly wind forecast
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>

          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis dataKey="time" stroke="#cbd5e1" />

          <YAxis stroke="#cbd5e1" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="wind"
            stroke="#38bdf8"
            fill="#0ea5e9"
            fillOpacity={0.25}
            strokeWidth={3}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WindChart;
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WeatherChart({ weather }) {

  if (!weather) return null;

  const data = [
    {
      name: "Temperature",
      value: weather.temperature,
    },
    {
      name: "Wind",
      value: weather.windspeed,
    },
    {
      name: "AQI",
      value: weather.aqi,
    },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl">

      <h2 className="text-2xl text-white font-bold mb-5">
        📊 City Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>

          <XAxis dataKey="name" stroke="white" />

          <YAxis stroke="white" />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#06b6d4"
            radius={[10,10,0,0]}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WeatherChart;
import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import HumidityChart from "../components/dashboard/charts/HumidityChart";
import TemperatureChart from "../components/dashboard/charts/TemperatureChart";
import WindChart from "../components/dashboard/charts/WindChart";
import AQIChart from "../components/dashboard/charts/AQIChart";
import RainPrediction from "../components/dashboard/charts/RainPrediction";

function Analytics() {
  const { weather } = useContext(WeatherContext);

  if (!weather) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-white text-3xl font-bold">
          🔍 Search a city from Dashboard first.
        </h1>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          📈 City Analytics
        </h1>

        <p className="text-slate-400 mt-2 text-lg">
          Live environmental statistics and performance metrics
        </p>
      </div>

      {/* City Health Score */}

<div className="mb-10">

  <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl p-8 shadow-xl">

    <h2 className="text-3xl font-bold text-white">
      🏙 City Health Score
    </h2>

    <p className="text-cyan-100 mt-2">
      AI-generated environmental score
    </p>

    <div className="mt-6 flex items-center gap-6">

      <div className="text-6xl font-bold text-white">

        {Math.min(
          100,
          Math.round(
            100 -
            weather.aqi * 0.4 -
            weather.windspeed * 0.2 +
            (30 - Math.abs(weather.temperature - 25))
          )
        )}

        %

      </div>

      <div>

        <div className="w-72 h-4 bg-white/20 rounded-full overflow-hidden">

          <div
            className="h-full bg-green-400 rounded-full"
            style={{
              width: `${Math.min(
                100,
                Math.round(
                  100 -
                  weather.aqi * 0.4 -
                  weather.windspeed * 0.2 +
                  (30 - Math.abs(weather.temperature - 25))
                )
              )}%`
            }}
          />

        </div>

        <p className="text-white mt-3">
          Overall environmental condition
        </p>

      </div>

    </div>

  </div>

</div>

      {/* Charts */}
      {/* Row 1 */}
<div className="grid lg:grid-cols-2 gap-6 mt-8">

  <RainPrediction weather={weather} />

  <HumidityChart weather={weather} />

</div>

{/* Row 2 */}
<div className="grid lg:grid-cols-2 gap-6 mt-8">

  <TemperatureChart weather={weather} />

  <WindChart weather={weather} />

</div>

    </>
  );
}

export default Analytics;
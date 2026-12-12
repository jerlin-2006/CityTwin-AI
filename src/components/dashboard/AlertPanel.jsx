function AlertPanel({ weather }) {

  if (!weather) {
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
hover:shadow-red-500/20
transition-all
duration-300
"
>
        <h2 className="text-white text-2xl font-bold">
          🚨 Alerts
        </h2>

        <p className="text-slate-400 mt-4">
          No alerts available.
        </p>
      </div>
    );
  }

  let alerts = [];

if (weather.temperature >= 35)
  alerts.push("🔥 Extreme Heat Warning");

if (weather.temperature < 5)
  alerts.push("❄️ Cold Weather Alert");

if (weather.aqi >= 80)
  alerts.push("🌫 Poor Air Quality");

if (weather.windspeed >= 25)
  alerts.push("💨 Strong Wind Advisory");

if (alerts.length === 0)
  alerts.push("✅ No active alerts");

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
        🚨 Alerts
      </h2>

      <div className="space-y-3">
  {alerts.map((alert, index) => (
    <div
      key={index}
      className="bg-slate-800 rounded-lg p-3 text-white"
    >
      {alert}
    </div>
  ))}
</div>
    </div>
  );
}

export default AlertPanel;
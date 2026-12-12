import {
  FaRobot,
  FaMapMarkedAlt,
  FaCloudSun,
  FaTrafficLight,
} from "react-icons/fa";

const features = [
  {
    title: "AI Predictions",
    desc: "Predict traffic congestion, weather changes and emergency situations using AI.",
    icon: <FaRobot />,
  },
  {
    title: "Digital Twin Map",
    desc: "Interactive city visualization with real-time infrastructure monitoring.",
    icon: <FaMapMarkedAlt />,
  },
  {
    title: "Live Weather",
    desc: "Display real-time weather updates for any city worldwide.",
    icon: <FaCloudSun />,
  },
  {
    title: "Traffic Monitoring",
    desc: "Monitor traffic flow and identify congestion hotspots.",
    icon: <FaTrafficLight />,
  },
];

function Features() {
  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-4">
          Why Choose CityTwin AI?
        </h2>

        <p className="text-slate-400 text-center mb-14">
          A smart platform that combines AI, maps and live city data.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-cyan-400 text-4xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-white text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
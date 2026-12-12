import { FaCar, FaCloudSun, FaBolt, FaLeaf } from "react-icons/fa";

function Stats() {
  const cards = [
    {
      title: "Traffic",
      value: "1,248",
      icon: <FaCar />,
      color: "text-cyan-400",
    },
    {
      title: "Weather",
      value: "29°C",
      icon: <FaCloudSun />,
      color: "text-yellow-400",
    },
    {
      title: "Energy",
      value: "72%",
      icon: <FaBolt />,
      color: "text-green-400",
    },
    {
      title: "Air Quality",
      value: "Good",
      icon: <FaLeaf />,
      color: "text-emerald-400",
    },
  ];

  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 px-8">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-slate-900/70 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:scale-105 transition duration-300"
          >
            <div className={`text-3xl ${card.color}`}>{card.icon}</div>

            <h2 className="text-white text-xl mt-4">{card.title}</h2>

            <p className="text-3xl font-bold text-white mt-2">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
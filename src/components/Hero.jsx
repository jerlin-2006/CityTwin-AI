import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-slate-950">

      {/* Background city image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1800')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Cyan glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-8 flex items-center">

        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 px-5 py-2 rounded-full backdrop-blur-md">
              🌐 AI Powered Smart City
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="text-6xl md:text-7xl font-bold text-white mt-8 leading-tight"
          >
            Welcome to
            <br />

            <span className="text-cyan-400">
              CityTwin AI
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-slate-300 mt-6 text-lg md:text-xl max-w-2xl leading-8"
          >
            Your intelligent digital twin for understanding
            city weather, environment, air quality and
            real-time urban conditions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex gap-4"
          >

            <Link to="/map">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-105">
                🗺️ Explore City Map
              </button>
            </Link>

            <Link to="/assistant">
              <button className="border border-cyan-400/40 bg-slate-900/50 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-500/20 transition-all duration-300">
                🤖 Talk to AI
              </button>
            </Link>

          </motion.div>

          {/* Small status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-10 flex items-center gap-3 text-slate-400"
          >
            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />

            CityTwin systems online
          </motion.div>

        </div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />

    </section>
  );
}

export default Hero;
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home() {
  return (
    <div className="h-screen overflow-hidden bg-slate-950">
      <Navbar />
      <Hero />
    </div>
  );
}

export default Home;
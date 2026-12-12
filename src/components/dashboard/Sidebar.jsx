import {
  FaHome,
  FaTachometerAlt,
  FaChartLine,
  FaRobot,
  FaCog,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
const menu = [
  {
    icon: <FaHome />,
    title: "Home",
    path: "/",
  },
  {
    icon: <FaTachometerAlt />,
    title: "Dashboard",
    path: "/dashboard",
  },
 
  {
    icon: <FaChartLine />,
    title: "Analytics",
    path: "/analytics",
  },
  {
    icon: <FaRobot />,
    title: "AI Assistant",
    path: "/assistant",
  },
  {
    icon: <FaCog />,
    title: "Settings",
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 p-6">
      <h1 className="text-3xl font-bold text-cyan-400 mb-12">
        CityTwin AI
      </h1>

      <nav className="space-y-3">
        {menu.map((item) => (
          <NavLink
  key={item.title}
  to={item.path}
  className={({ isActive }) =>
    `w-full flex items-center gap-4 p-4 rounded-xl transition ${
      isActive
        ? "bg-cyan-500 text-white"
        : "text-slate-300 hover:bg-cyan-500 hover:text-white"
    }`
  }
>
  {item.icon}
  {item.title}
</NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
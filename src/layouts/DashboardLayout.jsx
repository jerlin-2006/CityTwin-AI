import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">

      <Sidebar />

      <main className="flex-1 p-8">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
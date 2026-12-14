import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 min-w-0 min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-800 dark:text-white transition-colors duration-300 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
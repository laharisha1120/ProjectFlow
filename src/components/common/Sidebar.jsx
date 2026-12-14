
import { NavLink } from "react-router-dom";
import { sidebarData } from "../../data/sidebarData";

import { FaRocket } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-slate-950 dark:bg-slate-950 text-white flex flex-col border-r border-slate-800">

      {/* Logo */}
      <div className="px-6 py-8 border-b border-slate-800">
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl accent-bg flex items-center justify-center shadow-lg">
            <FaRocket className="text-white text-xl" />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              ProjectFlow
            </h1>

            <p className="text-sm text-slate-400">
              Project Management
            </p>
          </div>

        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">

        {sidebarData.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `
                group
                flex
                items-center
                gap-4
                px-4
                py-3
                rounded-xl
                transition-all
                duration-200
                ${
                  isActive
                    ? "accent-bg text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1"
                }
              `
              }
            >
              <Icon className="text-xl" />

              <span className="font-medium">
                {item.name}
              </span>

            </NavLink>
          );
        })}

      </nav>

      {/* Profile */}
      <div className="border-t border-slate-800 p-4">

        <div className="bg-slate-900 rounded-2xl p-4 flex items-center gap-3">

          <div className="w-12 h-12 rounded-full accent-bg flex items-center justify-center text-lg font-bold text-white">
            L
          </div>

          <div>
            <p className="font-semibold">
              Laharisha
            </p>

            <p className="text-sm text-slate-400">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;

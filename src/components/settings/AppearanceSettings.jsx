
import { useTheme } from "../../context/ThemeContext";

import {
  FiSun,
  FiMoon,
  FiMonitor,
  FiCheck,
  FiSliders,
} from "react-icons/fi";

import { HiOutlineSparkles } from "react-icons/hi2";

function AppearanceSettings() {
  const {
    theme,
    setTheme,
    accentColor,
    setAccentColor,
    compactMode,
    setCompactMode,
  } = useTheme();

  const themes = [
    { id: "light", title: "Light", icon: FiSun },
    { id: "dark", title: "Dark", icon: FiMoon },
    { id: "system", title: "System", icon: FiMonitor },
  ];

  const accentColors = [
    { id: "blue", value: "#2563eb" },
    { id: "green", value: "#22c55e" },
    { id: "purple", value: "#9333ea" },
    { id: "red", value: "#f43f5e" },
    { id: "orange", value: "#f97316" },
  ];

  return (
    <div className="space-y-4">

      {/* Theme Preference */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
            Theme Preference
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Choose your preferred application appearance.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {themes.map((item) => {
            const Icon = item.icon;
            const selected = theme === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={selected}
                className={`
                  relative flex flex-col items-center justify-center gap-2
                  rounded-xl border px-2 py-3
                  transition-all duration-200
                  ${
                    selected
                      ? "border-[var(--accent-color)] accent-light-bg"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600"
                  }
                `}
              >
                <Icon
                  size={20}
                  className={
                    selected
                      ? "accent-text"
                      : "text-slate-500 dark:text-slate-300"
                  }
                />

                <span className={`text-xs font-semibold ${
                  selected
                    ? "accent-text"
                    : "text-slate-600 dark:text-slate-300"
                }`}>
                  {item.title}
                </span>

                {selected && (
                  <FiCheck
                    size={14}
                    className="absolute top-1.5 right-1.5 accent-text"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-200 dark:border-slate-700" />

      {/* Accent Color */}
      <section>
        <div className="flex items-center gap-2 mb-1">
          <HiOutlineSparkles size={19} className="accent-text" />
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
            Accent Color
          </h3>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Personalize buttons, highlights, and active elements.
        </p>

        <div className="flex items-center gap-4">
          {accentColors.map((color) => {
            const selected = accentColor === color.id;

            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setAccentColor(color.id)}
                aria-label={`Select ${color.id} accent color`}
                aria-pressed={selected}
                className={`
                  w-8 h-8 rounded-full
                  flex items-center justify-center
                  transition-all duration-200
                  ${selected
                    ? "ring-[3px] ring-offset-2 dark:ring-offset-slate-800 scale-110"
                    : "hover:scale-110"}
                `}
                style={{
                  backgroundColor: color.value,
                  ...(selected
                    ? { "--tw-ring-color": color.value }
                    : {}),
                }}
              >
                {selected && (
                  <FiCheck size={17} className="text-white" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-200 dark:border-slate-700" />

      {/* Compact Mode */}
      <section className="
        flex items-center justify-between gap-3
        rounded-xl
        border border-slate-200 dark:border-slate-700
        bg-slate-50 dark:bg-slate-700/40
        p-3
      ">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 shrink-0 rounded-lg accent-light-bg flex items-center justify-center">
            <FiSliders size={18} className="accent-text" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
              Compact Mode
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Reduce spacing in supported sections.
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={compactMode}
          aria-label="Toggle compact mode"
          onClick={() => setCompactMode(!compactMode)}
          className={`
            relative inline-flex items-center
            w-11 h-6 shrink-0 rounded-full
            transition-colors duration-200
            focus:outline-none
            focus:ring-2 focus:ring-[var(--accent-color)]
            focus:ring-offset-2 dark:focus:ring-offset-slate-800
            ${compactMode
              ? "accent-bg"
              : "bg-slate-300 dark:bg-slate-600"}
          `}
        >
          <span className={`
            absolute left-1
            w-4 h-4 rounded-full
            bg-white shadow
            transition-transform duration-200
            ${compactMode ? "translate-x-5" : "translate-x-0"}
          `} />
        </button>
      </section>

    </div>
  );
}

export default AppearanceSettings;

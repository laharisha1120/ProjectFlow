
import { useEffect, useState } from "react";
import {
  FiMail,
  FiCheckSquare,
  FiFolder,
  FiClock,
  FiCheck,
} from "react-icons/fi";

const STORAGE_KEY = "projectflow-notifications";

const defaultSettings = {
  emailNotifications: true,
  taskUpdates: true,
  projectUpdates: true,
  deadlineReminders: true,
};

function NotificationsSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      return savedSettings
        ? { ...defaultSettings, ...JSON.parse(savedSettings) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Preferences remain available in the current React state.
    }
  }, [settings]);

  const notificationOptions = [
    {
      id: "emailNotifications",
      title: "Email Notifications",
      description: "Receive important updates through email.",
      icon: FiMail,
    },
    {
      id: "taskUpdates",
      title: "Task Updates",
      description:
        "Get notified when tasks are created, updated, or completed.",
      icon: FiCheckSquare,
    },
    {
      id: "projectUpdates",
      title: "Project Updates",
      description: "Stay informed about project progress and changes.",
      icon: FiFolder,
    },
    {
      id: "deadlineReminders",
      title: "Deadline Reminders",
      description:
        "Receive reminders about upcoming task and project deadlines.",
      icon: FiClock,
    },
  ];

  const handleToggle = (id) => {
    setSettings((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    setSaved(true);
  };

  const enabledCount = Object.values(settings).filter(Boolean).length;

  return (
    <div className="space-y-5">
      {/* Section heading */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
            Notification Preferences
          </h3>

          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Choose which notifications you want to receive.
          </p>
        </div>

        <span className="shrink-0 rounded-full accent-light-bg accent-text px-3 py-1 text-xs font-semibold">
          {enabledCount}/4 enabled
        </span>
      </div>

      {/* Notification options */}
      <div className="space-y-3">
        {notificationOptions.map((option) => {
          const Icon = option.icon;
          const isEnabled = settings[option.id];

          return (
            <div
              key={option.id}
              className="
                flex items-center justify-between gap-3
                rounded-xl
                border border-slate-200 dark:border-slate-700
                bg-slate-50/80 dark:bg-slate-700/30
                p-3 sm:p-4
                transition-all duration-200hover:border-[var(--accent-color)]
                hover:bg-white dark:hover:bg-slate-700/60
              "
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-xl
                    accent-light-bg accent-text
                  "
                >
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                    {option.title}
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {option.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isEnabled}
                aria-label={option.title}
                onClick={() => handleToggle(option.id)}
                className={`
                  relative inline-flex h-6 w-11 shrink-0
                  items-center rounded-full
                  transition-colors duration-200
                  focus:outline-none
                  focus:ring-2focus:ring-[var(--accent-color)]
                  focus:ring-offset-2
                  dark:focus:ring-offset-slate-800
                  ${
                    isEnabled
                      ? "accent-bg"
                      : "bg-slate-300 dark:bg-slate-600"
                  }
                `}
              >
                <span
                  className={`
                    absolute left-1 flex h-4 w-4
                    items-center justify-center rounded-full
                    bg-white shadow-sm
                    transition-transform duration-200
                    ${isEnabled ? "translate-x-5" : "translate-x-0"}
                  `}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Save confirmation */}
      {saved && (
        <div className="flex items-center gap-2 rounded-lg accent-light-bg px-3 py-2.5">
          <FiCheck className="accent-text shrink-0" size={16} />

          <p className="text-xs font-medium accent-text">
            Notification preferences updated successfully.
          </p>
        </div>
      )}
    </div>
  );
}

export default NotificationsSettings;

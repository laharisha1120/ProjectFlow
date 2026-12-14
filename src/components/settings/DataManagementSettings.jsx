import { useContext, useRef, useState } from "react";
import {
  FiDownload,
  FiUpload,
  FiRefreshCw,
  FiDatabase,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import { ProjectContext } from "../../context/ProjectContext";
import { TaskContext } from "../../context/TaskContext";
import { TeamContext } from "../../context/TeamContext";

const STORAGE_KEYS = {
  profile: "projectflow-profile",
  notifications: "projectflow-notifications",
  security: "projectflow-security",
  appearance: "projectflow-preferences",
};

function DataManagementSettings() {
  const { projects, replaceProjects, resetProjects } =
    useContext(ProjectContext);

  const { tasks, replaceTasks, resetTasks } =
    useContext(TaskContext);

  const { members, replaceMembers, resetMembers } =
    useContext(TeamContext);

  const fileInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isImporting, setIsImporting] = useState(false);

  const getStoredSettings = () => {
    const settings = {};

    Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
      try {
        const value = localStorage.getItem(storageKey);

        if (value !== null) {
          settings[key] = JSON.parse(value);
        }
      } catch {
        // Skip unreadable settings.
      }
    });

    return settings;
  };

  // Export all application data.
  const handleExport = () => {
    setError("");
    setMessage("");

    try {
      const backup = {
        application: "ProjectFlow",
        version: 1,
        exportedAt: new Date().toISOString(),

        data: {
          projects,
          tasks,
          members,
          settings: getStoredSettings(),
        },
      };

      const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `projectflow-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setMessage("Your ProjectFlow backup was downloaded successfully.");
    } catch {
      setError("Unable to export your data. Please try again.");
    }
  };

  // Open file picker.
  const handleImportClick = () => {
    setError("");
    setMessage("");
    fileInputRef.current?.click();
  };

  // Validate and import backup.
  const handleImport = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setMessage("");

    try {
      setIsImporting(true);

      if (!file.name.toLowerCase().endsWith(".json")) {
        throw new Error("Please select a JSON backup file.");
      }

      const fileContent = await file.text();
      const backup = JSON.parse(fileContent);

      if (
        backup.application !== "ProjectFlow" ||
        backup.version !== 1 ||
        !backup.data
      ) {
        throw new Error("This is not a valid ProjectFlow backup.");
      }

      const { projects, tasks, members, settings = {} } = backup.data;

      if (
        !Array.isArray(projects) ||
        !Array.isArray(tasks) ||
        !Array.isArray(members)
      ) {
        throw new Error("The backup contains invalid project, task, or team data.");
      }

      if (!window.confirm(
        "Importing this backup will replace your current projects, tasks, and team members. Continue?"
      )) {
        return;
      }

      // Update Context API state and localStorage.
      replaceProjects(projects);
      replaceTasks(tasks);
      replaceMembers(members);

      // Restore saved preferences when included.
      Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
        if (
          Object.prototype.hasOwnProperty.call(settings, key)
        ) {
          localStorage.setItem(
            storageKey,
            JSON.stringify(settings[key])
          );
        }
      });

      setMessage("Backup imported successfully. Refreshing ProjectFlow...");

      // Refresh components that read settings directly from localStorage.
      window.location.reload();

    } catch (err) {
      setError(err.message || "Unable to import the backup.");
    } finally {
      setIsImporting(false);

      // Allow selecting the same file again.
      event.target.value = "";
    }
  };

  // Restore original sample data and default preferences.
  const handleReset = () => {
    setError("");
    setMessage("");

    const confirmed = window.confirm(
      "Are you sure you want to reset ProjectFlow? Your current projects, tasks, team members, profile, and preferences will be replaced with their defaults. Export a backup first if you want to keep your data."
    );

    if (!confirmed) return;

    try {
      resetProjects();
      resetTasks();
      resetMembers();

      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });

      setMessage("ProjectFlow has been reset. Reloading...");

      window.location.reload();
    } catch {
      setError("Unable to reset ProjectFlow. Please try again.");
    }
  };

  return (
    <div className="space-y-6">

      {/* Introduction */}
      <div className="flex items-start gap-3">
        <div className="p-3 rounded-xl accent-light-bg accent-text">
          <FiDatabase size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-800 dark:text-white">
            Manage Application Data
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Export, import, or reset your ProjectFlow data.
          </p>
        </div>
      </div>

      {/* Data Summary */}
      <div className="
        grid grid-cols-1 sm:grid-cols-3 gap-3
      ">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Projects
          </p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
            {projects.length}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Tasks
          </p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
            {tasks.length}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Team Members
          </p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
            {members.length}
          </p>
        </div>
      </div>

      {/* Export Data */}
      <div className="
        rounded-xl
        border border-slate-200 dark:border-slate-700
        bg-slate-50 dark:bg-slate-700/40
        p-4 space-y-3
      ">
        <div>
          <h4 className="font-semibold text-slate-800 dark:text-white">
            Export Data
          </h4>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Download a JSON backup containing your projects, tasks,
            team members, and saved preferences.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          className="
            w-full sm:w-auto
            flex items-center justify-center gap-2
            rounded-xl accent-bg text-white
            px-5 py-3
            font-medium hover:opacity-90 transition
          "
        >
          <FiDownload />
          Export Backup
        </button>
      </div>

      {/* Import Data */}
      <div className="
        rounded-xl
        border border-slate-200 dark:border-slate-700
        bg-slate-50 dark:bg-slate-700/40
        p-4 space-y-3
      ">
        <div>
          <h4 className="font-semibold text-slate-800 dark:text-white">
            Import Data
          </h4>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Restore ProjectFlow using a previously exported JSON backup.
            Your existing project, task, and team data will be replaced.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImport}
          className="hidden"
        />

        <button
          type="button"
          onClick={handleImportClick}
          disabled={isImporting}
          className="
            w-full sm:w-auto
            flex items-center justify-center gap-2
            rounded-xl
            border border-slate-300 dark:border-slate-600
            text-slate-700 dark:text-slate-200
            px-5 py-3
            font-medium
            hover:bg-slate-100 dark:hover:bg-slate-600
            transition
            disabled:opacity-50
          "
        >
          <FiUpload />
          {isImporting ? "Importing..." : "Import Backup"}
        </button>
      </div>

      {/* Reset Data */}
      <div className="
        rounded-xl
        border border-red-200 dark:border-red-900/50
        bg-red-50 dark:bg-red-950/20
        p-4 space-y-3
      ">
        <div>
          <h4 className="font-semibold text-red-700 dark:text-red-400">
            Reset Application Data
          </h4>

          <p className="text-sm text-red-600 dark:text-red-300 mt-1">
            Restore the original sample projects, tasks, and team members.
            Saved profile and application preferences will also be reset.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="
            w-full sm:w-auto
            flex items-center justify-center gap-2
            rounded-xl
            bg-red-600 text-white
            px-5 py-3
            font-medium
            hover:bg-red-700
            transition
          "
        >
          <FiRefreshCw />
          Reset ProjectFlow
        </button>
      </div>

      {/* Feedback */}
      {message && (
        <p className="flex items-start gap-2 text-sm text-green-600 dark:text-green-400" role="status">
          <FiCheckCircle className="shrink-0 mt-0.5" />
          {message}
        </p>
      )}

      {error && (
        <p className="flex items-start gap-2 text-sm text-red-500" role="alert">
          <FiAlertCircle className="shrink-0 mt-0.5" />
          {error}
        </p>
      )}

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Your data is currently stored in this browser. Export backups
        regularly to avoid losing your information.
      </p>

    </div>
  );
}

export default DataManagementSettings;

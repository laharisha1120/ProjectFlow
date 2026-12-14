
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiBell,
  FiSearch,
  FiSettings,
} from "react-icons/fi";

import SearchDropdown from "./SearchDropdown";
import useGlobalSearch from "../../hooks/useGlobalSearch";

import { getSavedProfile } from "../../utils/profileStorage";

function Navbar() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const [profile, setProfile] = useState(getSavedProfile);

  const searchRef = useRef(null);
  const searchContainerRef = useRef(null);

  const {
    filteredProjects,
    filteredTasks,
    filteredMembers,
  } = useGlobalSearch(query);

  // Listen for profile updates.
  useEffect(() => {
    const updateProfile = () => {
      setProfile(getSavedProfile());
    };

    window.addEventListener("profileUpdated", updateProfile);

    return () => {
      window.removeEventListener("profileUpdated", updateProfile);
    };
  }, []);

  // Update profile if localStorage changes in another tab.
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "projectflow-profile") {
        setProfile(getSavedProfile());
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setQuery("");
        setShowDropdown(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    function handleShortcut(event) {
      if (
        event.ctrlKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
        setShowDropdown(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const handleSearchSelect = ({ type, item }) => {
    switch (type) {
      case "project":
        navigate("/projects", {
          state: {
            selectedProjectId: item.id,
          },
        });
        break;

      case "task":
        navigate("/tasks", {
          state: {
            selectedTaskId: item.id,
          },
        });
        break;

      case "member":
        navigate("/team", {
          state: {
            selectedMemberId: item.id,
          },
        });
        break;

      default:
        break;
    }

    setQuery("");
    setShowDropdown(false);
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="
      h-20
      bg-white dark:bg-slate-900
      border-b border-gray-200 dark:border-slate-700
      px-8
      transition-colors duration-300
    ">

      <div className="h-full flex items-center justify-between">

        {/* Search */}
        <div
          ref={searchContainerRef}
          className="relative w-full max-w-md"
        >
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400"
            size={18}
          />

          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => {
              if (query.trim() !== "") {
                setShowDropdown(true);
              }
            }}
            placeholder="Search projects, tasks..."
            className="
              w-full h-12 rounded-xl
              border border-gray-200 dark:border-slate-700
              bg-slate-50 dark:bg-slate-800
              text-slate-800 dark:text-white
              pl-11 pr-4 text-sm
              placeholder:text-gray-400 dark:placeholder:text-slate-400
              transition-all duration-200
              focus:bg-white dark:focus:bg-slate-800
              focus:border-[var(--accent-color)]
              focus:ring-4 focus:ring-[var(--accent-light)]
              focus:outline-none
            "
          />

          {showDropdown && query.trim() !== "" && (
            <SearchDropdown
              filteredProjects={filteredProjects}
              filteredTasks={filteredTasks}
              filteredMembers={filteredMembers}
              onSelect={handleSearchSelect}
            />
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">

          {/* Notification */}
          <button
            type="button"
            aria-label="Notifications"
            className="
              relative w-11 h-11 rounded-xl
              text-slate-600 dark:text-slate-300
              hover:bg-slate-100 dark:hover:bg-slate-800
              transition
              flex items-center justify-center
            "
          >
            <FiBell size={20} />

            <span className="
              absolute top-2 right-2
              w-2 h-2 rounded-full bg-red-500
            " />
          </button>

          {/* Settings */}
          <button
            type="button"
            aria-label="Settings"
            onClick={() => navigate("/settings")}
            className="
              w-11 h-11 rounded-xl
              text-slate-600 dark:text-slate-300
              hover:bg-slate-100 dark:hover:bg-slate-800
              transition
              flex items-center justify-center
            "
          >
            <FiSettings size={20} />
          </button>

          <div className="h-10 w-px bg-gray-200 dark:bg-slate-700 mx-2" />

          {/* Dynamic Profile */}
          <button
            type="button"
            onClick={() => navigate("/settings")}
            aria-label="Open profile settings"
            className="
              flex items-center gap-3
              rounded-xl px-3 py-2
              hover:bg-slate-100 dark:hover:bg-slate-800
              transition
            "
          >
            <div className="
              w-11 h-11 rounded-full
              accent-bg
              flex items-center justify-center
              text-white font-bold
            ">
              {initials || "U"}
            </div>

            <div className="hidden lg:block text-left">
              <p className="font-semibold text-gray-800 dark:text-white">
                {profile.name}
              </p>

              <p className="text-sm text-gray-500 dark:text-slate-400">
                {profile.role}
              </p>
            </div>
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;

import { useRef, useEffect } from "react";

import statusColors from "../../utils/statusColors";
import { FaEdit, FaTrash } from "react-icons/fa";

function ProjectCard({
  project,
  highlight,
  onEdit = () => {},
  onDelete = () => {},
  showActions = true,
}) {
  const cardRef = useRef(null);

  const statusDot = statusColors[project.status] || "bg-slate-400";

  useEffect(() => {
    if (highlight && cardRef.current) {
      cardRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlight]);

  return (
    <div
      ref={cardRef}
      className={`
        group
        flex flex-col
        min-w-0 h-full
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        rounded-2xl
        border
        p-5
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-1
        transition-all duration-300 ease-in-out
        ${
          highlight
            ? "ring-2 accent-border accent-light-bg shadow-lg"
            : "border-gray-200 dark:border-slate-700"
        }
      `}
    >
      {/* Project Header */}
      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0 flex-1">
          <h2 className="
            text-lg font-bold
            text-slate-800 dark:text-white
            leading-snugbreak-words
            group-hover:accent-text
            transition-colors duration-200
          ">
            {project.title}
          </h2>

          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Project
          </p>
        </div>

        {/* Project Status */}
        <div className="
          inline-flex items-center gap-2
          shrink-0
          px-3 py-1.5
          rounded-full
          bg-slate-100 dark:bg-slate-700/70
          text-xs font-semibold
          text-slate-700 dark:text-slate-200
        ">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusDot}`}
          ></span>

          {project.status}
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-slate-100 dark:border-slate-700 my-5"></div>

      {/* Project Details */}
      <div className="grid grid-cols-2 gap-3">

        {/* Members */}
        <div className="
          min-w-0
          rounded-xl
          bg-slate-50 dark:bg-slate-900/60
          p-3
        ">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            Team Members
          </p>

          <div className="flex items-center gap-2">
            <span className="text-lg">👥</span>

            <span className="text-sm font-bold text-slate-800 dark:text-white">
              {project.members}
            </span>
          </div>
        </div>

        {/* Due Date */}
        <div className="
          min-w-0
          rounded-xl
          bg-slate-50 dark:bg-slate-900/60
          p-3
        ">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            Due Date
          </p>

          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg shrink-0">📅</span>

            <span className="text-sm font-bold text-slate-800 dark:text-white truncate">
              {project.dueDate}
            </span>
          </div>
        </div>

      </div>

      {/* Project Actions */}
      {showActions && (
        <div className="
          flex items-center gap-3
          border-t border-slate-100 dark:border-slate-700
          mt-5 pt-4
        ">

          <button
            onClick={() => onEdit(project)}
            aria-label={`Edit ${project.title}`}
            className="
              flex-1
              inline-flex items-center justify-center gap-2
              px-3 py-2
              rounded-lg
              accent-text
              bg-slate-50 dark:bg-slate-900/60
              hover:accent-light-bg
              font-semibold text-sm
              transition-all duration-200
            "
          >
            <FaEdit />
            Edit
          </button>

          <button
            onClick={() => onDelete(project)}
            aria-label={`Delete ${project.title}`}
            className="
              flex-1
              inline-flex items-center justify-center gap-2
              px-3 py-2
              rounded-lg
              text-red-600 dark:text-red-400
              bg-red-50 dark:bg-red-500/10
              hover:bg-red-100 dark:hover:bg-red-500/20
              font-semibold text-sm
              transition-all duration-200
            "
          >
            <FaTrash />
            Delete
          </button>

        </div>
      )}
    </div>
  );
}

export default ProjectCard;

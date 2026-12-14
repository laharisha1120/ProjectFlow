
import { FaEdit, FaTrash, FaCalendarAlt, FaFlag } from "react-icons/fa";
import statusColors from "../../utils/statusColors";
import priorityColors from "../../utils/priorityColors";
import { useRef, useEffect } from "react";

function TaskCard({
  task,
  highlight,
  onEdit = () => {},
  onDelete = () => {},
  showActions = true,
}) {
  const cardRef = useRef(null);

  const statusDot = statusColors[task.status];
  const priorityDot = priorityColors[task.priority];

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
        w-full 
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        rounded-2xl
        border
        p-5
        shadow-sm
        transition-all duration-300 ease-in-out
        hover:-translate-y-1
        hover:shadow-lg
        ${
          highlight
            ? "ring-2 accent-border accent-light-bg shadow-lg"
            : "border-gray-200 dark:border-slate-700"
        }
      `}
    >
      {/* Task Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white break-words">
            {task.title}
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Task
          </p>
        </div>

        {/* Status Badge */}
        <span className="
          inline-flex items-center gap-2
          shrink-0
          rounded-full
          bg-slate-100 dark:bg-slate-700
          px-3 py-2
          text-xs font-semibold
          text-slate-700 dark:text-slate-200
        ">
          <span className={`w-2.5 h-2.5 rounded-full ${statusDot}`} />
          {task.status}
        </span>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 my-5" />

      {/* Task Details */}
      <div className="grid grid-cols-2 gap-3">

        {/* Priority */}
        <div className="
          min-w-0
          rounded-xl
          bg-slate-50 dark:bg-slate-900
          p-3
        ">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Priority
          </p>

          <div className="flex items-center gap-2 min-w-0">
            <FaFlag className={`shrink-0 ${priorityDot}`} />

            <span className="text-sm font-bold text-slate-800 dark:text-white truncate">
              {task.priority}
            </span>
          </div>
        </div>

        {/* Due Date */}
        <div className="
          min-w-0
          rounded-xl
          bg-slate-50 dark:bg-slate-900
          p-3
        ">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Due Date
          </p>

          <div className="flex items-center gap-2 min-w-0">
            <FaCalendarAlt className="text-blue-500 shrink-0" />

            <span className="text-sm font-bold text-slate-800 dark:text-white truncate">
              {task.dueDate}
            </span>
          </div>
        </div>

      </div>

      {/* Actions */}
      {showActions && (
        <>
          <div className="border-t border-slate-200 dark:border-slate-700 my-5" />

          <div className="grid grid-cols-2 gap-3">

            <button
              onClick={() => onEdit(task)}
              className="
                flex items-center justify-center gap-2
                rounded-xl
                bg-slate-50 dark:bg-slate-900
                accent-text
                font-semibold text-sm
                py-3
                hover:opacity-80
                transition-all duration-200
              "
            >
              <FaEdit />
              Edit
            </button>

            <button
              onClick={() => onDelete(task)}
              className="
                flex items-center justify-center gap-2
                rounded-xl
                bg-red-50 dark:bg-red-500/10
                text-red-600 dark:text-red-400
                font-semibold text-sm
                py-3
                hover:bg-red-100 dark:hover:bg-red-500/20
                transition-all duration-200
              "
            >
              <FaTrash />
              Delete
            </button>

          </div>
        </>
      )}
    </div>
  );
}

export default TaskCard;

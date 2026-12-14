
import { useState, useEffect } from "react";

function TaskForm({
  task,
  onAddTask,
  onUpdateTask,
  onClose,
}) {
  const [taskTitle, setTaskTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("To Do");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = task !== null;

  useEffect(() => {
    if (task) {
      setTaskTitle(task.title);
      setPriority(task.priority);
      setStatus(task.status);
      setDueDate(task.dueDate);
    } else {
      setTaskTitle("");
      setPriority("Medium");
      setStatus("To Do");
      setDueDate("");
    }

    setErrors({});
  }, [task]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = {};

    if (taskTitle.trim() === "") {
      validationErrors.taskTitle = "Task title is required.";
    }

    if (dueDate === "") {
      validationErrors.dueDate = "Please select a due date.";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      const taskData = {
        id: isEditMode ? task.id : Date.now(),
        title: taskTitle.trim(),
        priority,
        status,
        dueDate,
      };

      if (isEditMode) {
        onUpdateTask(taskData);
      } else {
        onAddTask(taskData);
      }

      onClose();

      setTaskTitle("");
      setPriority("Medium");
      setStatus("To Do");
      setDueDate("");
      setIsSubmitting(false);
    }, 1500);
  };

  const inputClass = `
    w-full
    rounded-xl
    border border-slate-200 dark:border-slate-600
    bg-slate-50 dark:bg-slate-900
    text-slate-800 dark:text-white
    placeholder-slate-400 dark:placeholder-slate-500
    px-4 py-3
    outline-none
    focus:border-[var(--accent-color)]
    focus:ring-2
    focus:ring-[var(--accent-color)]
    transition-all duration-200
  `;

  const labelClass = `
    block
    text-sm font-semibold
    text-slate-700 dark:text-slate-200
    mb-2
  `;

  const selectClass = `${inputClass} appearance-none pr-12 cursor-pointer`;

  const renderArrow = () => (
    <span className="
      pointer-events-none
      absolute right-4 top-1/2
      -translate-y-1/2
      text-slate-600 dark:text-slate-300
    ">
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="m6 9 6 6 6-6"
        />
      </svg>
    </span>
  );

  return (
    <div className="
      w-full max-w-xl
      bg-white dark:bg-slate-800
      text-slate-800 dark:text-white
      rounded-2xl
      p-5 sm:p-7
      transition-colors duration-300
    ">

      {/* Form Heading */}
      <div className="mb-7">
        <p className="text-xs font-bold tracking-widest accent-text mb-2">
          TASK MANAGEMENT
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {isEditMode ? "Edit Task" : "Create New Task"}
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {isEditMode
            ? "Update your task details below."
            : "Enter the details to add a new task to your workspace."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Task Title */}
        <div>
          <label className={labelClass}>
            Task Title
          </label>

          <input
            type="text"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            placeholder="Enter task title"
            className={inputClass}
          />

          {errors.taskTitle && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.taskTitle}
            </p>
          )}
        </div>

        {/* Priority */}
        <div>
          <label className={labelClass}>
            Priority
          </label>

          <div className="relative">
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className={selectClass}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            {renderArrow()}
          </div>
        </div>

        {/* Status */}
        <div>
          <label className={labelClass}>
            Task Status
          </label>

          <div className="relative">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={selectClass}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            {renderArrow()}
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className={labelClass}>
            Task Due Date
          </label>

          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={inputClass}
          />

          {errors.dueDate && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.dueDate}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="
          flex flex-col-reverse sm:flex-row
          justify-end gap-3
          border-t border-slate-100 dark:border-slate-700
          pt-5 mt-7
        ">

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="
              rounded-xl
              border border-slate-200 dark:border-slate-600
              px-5 py-3
              font-semibold text-sm
              hover:bg-slate-100 dark:hover:bg-slate-700
              transition-all duration-200
              disabled:opacity-50
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="
              rounded-xl
              accent-bg
              px-6 py-3
              text-white font-semibold text-sm
              hover:opacity-90
              active:scale-[0.98]
              shadow-sm
              transition-all duration-200
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {isSubmitting
              ? isEditMode
                ? "Saving Changes..."
                : "Adding Task..."
              : isEditMode
                ? "Save Changes"
                : "Create Task"}
          </button>

        </div>
      </form>
    </div>
  );
}

export default TaskForm;

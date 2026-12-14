
import { useState, useEffect } from "react";

function ProjectForm({
  project,
  onAddProject,
  onUpdateProject,
  onClose,
}) {
  const [projectName, setProjectName] = useState("");
  const [status, setStatus] = useState("Planning");
  const [members, setMembers] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = project !== null;

  useEffect(() => {
    if (project) {
      setProjectName(project.title);
      setStatus(project.status);
      setMembers(project.members);
      setDueDate(project.dueDate);
    } else {
      setProjectName("");
      setStatus("Planning");
      setMembers("");
      setDueDate("");
    }

    setErrors({});
  }, [project]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = {};

    if (projectName.trim() === "") {
      validationErrors.projectName = "Project name is required.";
    }

    if (Number(members) <= 0 || members === "") {
      validationErrors.members = "Members must be greater than 0.";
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
      const projectData = {
        id: isEditMode ? project.id : Date.now(),
        title: projectName.trim(),
        status: status,
        members: Number(members),
        dueDate: dueDate,
      };

      if (isEditMode) {
        onUpdateProject(projectData);
      } else {
        onAddProject(projectData);
      }

      onClose();

      setProjectName("");
      setStatus("Planning");
      setMembers("");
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

  return (
    <div
      className="
        w-full max-w-xl
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        rounded-2xl
        p-5 sm:p-7
        transition-colors duration-300
      "
    >
      {/* Form Heading */}
      <div className="mb-7">
        <p className="text-xs font-bold tracking-widest accent-text mb-2">
          PROJECT MANAGEMENT
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {isEditMode ? "Edit Project" : "Create New Project"}
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {isEditMode
            ? "Update your project details below."
            : "Enter the details to add a new project to your workspace."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Project Name */}
        <div>
          <label className={labelClass}>
            Project Name
          </label>

          <input
            type="text"
            value={projectName}
            onChange={(event) => {
              setProjectName(event.target.value);
            }}
            placeholder="Enter project name"
            className={inputClass}
          />

          {errors.projectName && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.projectName}
            </p>
          )}
        </div>

        
        {/* Status */}
        <div>
          <label className={labelClass}>
            Project Status
          </label>

          <div className="relative">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={`${inputClass} appearance-none pr-12 cursor-pointer`}
            >
              <option>Planning</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            {/* Custom Dropdown Arrow */}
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
          </div>
        </div>

        {/* Members */}
        <div>
          <label className={labelClass}>
            Number of Members
          </label>

          <input
            type="number"
            min="1"
            value={members}
            onChange={(event) => setMembers(event.target.value)}
            placeholder="Enter number of members"
            className={inputClass}
          />

          {errors.members && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.members}
            </p>
          )}
        </div>

        {/* Due Date */}
        <div>
          <label className={labelClass}>
            Project Due Date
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
                : "Adding Project..."
              : isEditMode
                ? "Save Changes"
                : "Create Project"}
          </button>

        </div>
      </form>
    </div>
  );
}

export default ProjectForm;

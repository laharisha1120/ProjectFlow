
import { useState, useEffect } from "react";

function MemberForm({
  member,
  onAddMember,
  onUpdateMember,
  onClose,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Frontend");
  const [status, setStatus] = useState("Active");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (member) {
      setName(member.name);
      setEmail(member.email);
      setRole(member.role);
      setStatus(member.status);
    } else {
      setName("");
      setEmail("");
      setRole("Frontend");
      setStatus("Active");
    }

    setErrors({});
  }, [member]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newMember = {
      id: member ? member.id : Date.now(),
      name: name.trim(),
      email: email.trim(),
      role,
      status,
    };

    if (member) {
      onUpdateMember(newMember);
    } else {
      onAddMember(newMember);
    }

    onClose();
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

  const selectClass = `
    ${inputClass}
    appearance-none
    pr-11
    cursor-pointer
  `;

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
          TEAM MANAGEMENT
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {member ? "Edit Team Member" : "Add New Member"}
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {member
            ? "Update your team member's details below."
            : "Enter the details to add a new member to your team."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Name */}
        <div>
          <label className={labelClass}>
            Full Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter member name"
            className={inputClass}
          />

          {errors.name && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email address"
            className={inputClass}
          />

          {errors.email && (
            <p className="text-red-500 text-xs font-medium mt-2">
              {errors.email}
            </p>
          )}
        </div>

        {/* Role */}
        <div>
          <label className={labelClass}>
            Team Role
          </label>

          <div className="relative">
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className={selectClass}
            >
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Full Stack">Full Stack</option>
              <option value="UI/UX">UI/UX</option>
              <option value="QA">QA</option>
              <option value="Manager">Manager</option>
            </select>

            {renderArrow()}
          </div>
        </div>

        {/* Status */}
        <div>
          <label className={labelClass}>
            Member Status
          </label>

          <div className="relative">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={selectClass}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {renderArrow()}
          </div>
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
            className="
              rounded-xl
              border border-slate-200 dark:border-slate-600
              px-5 py-3
              font-semibold text-sm
              hover:bg-slate-100 dark:hover:bg-slate-700
              transition-all duration-200
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            className="
              rounded-xl
              accent-bg
              px-6 py-3
              text-white font-semibold text-sm
              hover:opacity-90
              active:scale-[0.98]
              shadow-sm
              transition-all duration-200
            "
          >
            {member ? "Update Member" : "Create Member"}
          </button>

        </div>
      </form>
    </div>
  );
}

export default MemberForm;

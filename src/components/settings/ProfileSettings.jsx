import { useEffect, useState } from "react";
import {
  FiCamera,
  FiEdit2,
  FiSave,
  FiX,
  FiUser,
  FiMail,
  FiShield,
} from "react-icons/fi";
import {
  getSavedProfile,
  saveProfile,
} from "../../utils/profileStorage";

function ProfileSettings() {
  const [profile, setProfile] = useState(() => getSavedProfile());

  const [formData, setFormData] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
    setError("");
    setSuccess("");
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
    setError("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const updatedProfile = {
      ...profile,
      name,
      email,
    };

    try {
      saveProfile(updatedProfile);

      setProfile(updatedProfile);
      setFormData(updatedProfile);
      setIsEditing(false);
      setError("");
      setSuccess("Profile updated successfully.");
    } catch {
      setError("Unable to save profile.");
    }
  };

  const inputClass = `
    w-full rounded-lg
    border border-slate-200 dark:border-slate-600
    bg-slate-50 dark:bg-slate-700
    px-3 py-2.5
    text-sm text-slate-700 dark:text-slate-200
    focus:outline-none
    focus:ring-2 focus:ring-[var(--accent-color)]
    transition
  `;

  return (
    <div className="space-y-5">

      {/* Compact Profile Header */}
      <div className="flex items-center gap-3">

        <div className="
          w-14 h-14 shrink-0
          rounded-full accent-bg
          flex items-center justify-center
          text-white text-lg font-bold
          shadow-sm
        ">
          {initials || "U"}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-800 dark:text-white truncate">
            {profile.name}
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
            {profile.email}
          </p>

          <span className="
            inline-block mt-1
            rounded-full
            accent-light-bg accent-text
            px-2.5 py-0.5
            text-xs font-medium
          ">
            {profile.role}
          </span>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={handleEdit}
            className="
              shrink-0
              flex items-center gap-2
              rounded-lg
              accent-light-bg accent-text
              px-3 py-2
              text-sm font-medium
              hover:opacity-80 transition
            "
          >
            <FiEdit2 size={15} />
            <span className="hidden sm:inline">Edit</span>
          </button>
        )}

      </div>

      {/* Edit Form */}
      {isEditing && (
        <form onSubmit={handleSave} className="
          border-t border-slate-200 dark:border-slate-700
          pt-5 space-y-4
        ">

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              <FiUser />
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              <FiMail />
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              <FiShield />
              Role
            </label>

            <input
              type="text"
              value={profile.role}
              readOnly
              className={`${inputClass} opacity-70 cursor-not-allowed`}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-2 justify-end">

            <button
              type="button"
              onClick={handleCancel}
              className="
                flex items-center gap-2
                rounded-lg
                border border-slate-200 dark:border-slate-600
                px-4 py-2
                text-sm text-slate-600 dark:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-700
                transition
              "
            >
              <FiX />
              Cancel
            </button>

            <button
              type="submit"
              className="
                flex items-center gap-2
                rounded-lg accent-bg
                px-4 py-2
                text-sm text-white font-medium
                hover:opacity-90 transition
              "
            >
              <FiSave />
              Save Changes
            </button>

          </div>

        </form>
      )}

      {success && !isEditing && (
        <p className="text-sm text-green-600 dark:text-green-400">
          {success}
        </p>
      )}

    </div>
  );
}

export default ProfileSettings;

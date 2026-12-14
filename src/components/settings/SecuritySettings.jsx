
import { useState } from "react";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiBell,
  FiCheckCircle,
  FiAlertCircle,
  FiCheck,
} from "react-icons/fi";

const STORAGE_KEY = "projectflow-security";

const getSavedPreferences = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? { loginAlerts: JSON.parse(saved).loginAlerts ?? true }
      : { loginAlerts: true };
  } catch {
    return { loginAlerts: true };
  }
};

function SecuritySettings() {
  const [preferences, setPreferences] = useState(getSavedPreferences);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const getPasswordStrength = (password) => {
    if (!password) return "";

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";

    return "Strong";
  };

  const passwordStrength = getPasswordStrength(passwords.newPassword);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setError("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.currentPassword === passwords.newPassword) {
      setError(
        "Your new password must be different from your current password."
      );
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    setError("");

    setMessage(
      "Password validation successful. Actual password changes require a backend authentication service."
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleLoginAlerts = () => {
    const updatedPreferences = {
      ...preferences,
      loginAlerts: !preferences.loginAlerts,
    };

    setPreferences(updatedPreferences);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedPreferences)
      );
    } catch {
      setError("Unable to save your preference.");
    }
  };

  const inputClass = `
    w-full rounded-xl
    border border-slate-200 dark:border-slate-600
    bg-slate-50 dark:bg-slate-700/50
    px-4 py-3 pr-11
    text-sm text-slate-700 dark:text-slate-200
    placeholder:text-slate-400 dark:placeholder:text-slate-500
    focus:outline-none
    focus:border-[var(--accent-color)]
    focus:ring-2 focus:ring-[var(--accent-light)]
    transition-all duration-200
  `;

  const passwordFields = [
    {
      name: "currentPassword",
      label: "Current Password",
      placeholder: "Enter current password",
    },
    {
      name: "newPassword",
      label: "New Password",
      placeholder: "Enter new password",
    },
    {
      name: "confirmPassword",
      label: "Confirm New Password",
      placeholder: "Confirm new password",
    },
  ];

  const sectionHeading = (Icon, title, description) => (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl accent-light-bg accent-text">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
          {title}
        </h3>

        <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Change Password */}
      <section className="space-y-4">
        {sectionHeading(
          FiLock,
          "Change Password",
          "Update your account password."
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {passwordFields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {field.label}
              </label>

              <div className="relative">
                <input
                  id={field.name}
                  type={showPasswords[field.name] ? "text" : "password"}
                  name={field.name}
                  value={passwords[field.name]}
                  onChange={handlePasswordChange}
                  placeholder={field.placeholder}
                  className={inputClass}
                  autoComplete="off"
                />

                <button
                  type="button"
                  onClick={() => togglePasswordVisibility(field.name)}
                  className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    text-slate-400 hover:accent-text
                    transition-colors
                  "
                  aria-label={
                    showPasswords[field.name]
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPasswords[field.name] ? (
                    <FiEyeOff size={18} />
                  ) : (
                    <FiEye size={18} />
                  )}
                </button>
              </div>

              {field.name === "newPassword" &&
                passwords.newPassword && (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400">
                        Password strength
                      </span>

                      <span
                        className={
                          passwordStrength === "Strong"
                            ? "font-semibold text-green-500"
                            : passwordStrength === "Medium"
                              ? "font-semibold text-yellow-500"
                              : "font-semibold text-red-500"
                        }
                      >
                        {passwordStrength}
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-600">
                      <div
                        className={`
                          h-full rounded-full transition-all duration-300
                          ${
                            passwordStrength === "Strong"
                              ? "w-full bg-green-500"
                              : passwordStrength === "Medium"
                                ? "w-2/3 bg-yellow-500"
                                : "w-1/3 bg-red-500"
                          }
                        `}
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Use at least 8 characters with uppercase, lowercase,
                      numbers, and special characters.
                    </p>
                  </div>
                )}
            </div>
          ))}

          {error && (
            <div
              className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400"
              role="alert"
            >
              <FiAlertCircle className="mt-0.5 shrink-0" size={15} />
              <p>{error}</p>
            </div>
          )}

          {message && (
            <div
              className="flex items-start gap-2 rounded-lg bg-green-50 px-3 py-2.5 text-xs text-green-700 dark:bg-green-900/20 dark:text-green-400"
              role="status"
            >
              <FiCheckCircle className="mt-0.5 shrink-0" size={15} />
              <p>{message}</p>
            </div>
          )}

          <button
            type="submit"
            className="
              flex w-full items-center justify-center gap-2
              rounded-xl accent-bg
              px-4 py-3
              text-sm font-semibold text-white
              hover:opacity-90
              focus:outline-none focus:ring-2
              focus:ring-[var(--accent-color)]
              focus:ring-offset-2
              dark:focus:ring-offset-slate-800
              transition-all duration-200
            "
          >
            <FiLock size={16} />
            Validate Password Change
          </button>
        </form>
      </section>

      <div className="border-t border-slate-100 dark:border-slate-700" />

      {/* Two-Factor Authentication */}
      <section className="space-y-3">
        {sectionHeading(
          FiShield,
          "Two-Factor Authentication",
          "Add an extra layer of account protection."
        )}

        <div
          className="
            flex flex-col gap-3
            rounded-xl
            border border-slate-200 dark:border-slate-700
            bg-slate-50/80 dark:bg-slate-700/30
            p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4
          "
        >
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Two-factor authentication
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Not configured
            </p>
          </div>

          <span
            className="
              w-fit rounded-full
              bg-yellow-100 px-3 py-1
              text-xs font-semibold text-yellow-700
              dark:bg-yellow-900/30 dark:text-yellow-400
            "
          >
            Backend required
          </span>
        </div>
      </section>

      <div className="border-t border-slate-100 dark:border-slate-700" />

      {/* Login Alerts */}
      <section className="space-y-3">
        {sectionHeading(
          FiBell,
          "Login Alerts",
          "Manage notifications about account sign-ins."
        )}

        <div
          className="
            flex items-center justify-between gap-3
            rounded-xl
            border border-slate-200 dark:border-slate-700
            bg-slate-50/80 dark:bg-slate-700/30
            p-3 sm:p-4
          "
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Login Notifications
            </p>

            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Receive alerts about new account sign-ins.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.loginAlerts}
            aria-label="Login Notifications"
            onClick={handleLoginAlerts}
            className={`
              relative inline-flex h-6 w-11 shrink-0
              items-center rounded-full
              transition-colors duration-200
              focus:outline-none
              focus:ring-2 focus:ring-[var(--accent-color)]
              focus:ring-offset-2
              dark:focus:ring-offset-slate-800
              ${
                preferences.loginAlerts
                  ? "accent-bg"
                  : "bg-slate-300 dark:bg-slate-600"
              }
            `}
          >
            <span
              className={`
                absolute left-1 h-4 w-4
                rounded-full bg-white shadow-sm
                transition-transform duration-200
                ${
                  preferences.loginAlerts
                    ? "translate-x-5"
                    : "translate-x-0"
                }
              `}
            />
          </button>
        </div>

        {preferences.loginAlerts && (
          <p className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
            <FiCheck size={14} />
            Login alerts are enabled.
          </p>
        )}
      </section>
    </div>
  );
}

export default SecuritySettings;

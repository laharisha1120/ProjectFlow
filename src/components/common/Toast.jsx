
import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
  FaExclamationTriangle,
  FaTimes,
} from "react-icons/fa";

const toastConfig = {
  success: {
    bgColor: "bg-green-600",
    icon: FaCheckCircle,
  },
  error: {
    bgColor: "bg-red-600",
    icon: FaExclamationCircle,
  },
  warning: {
    bgColor: "bg-yellow-500",
    icon: FaExclamationTriangle,
  },
  info: {
    bgColor: "bg-blue-600",
    icon: FaInfoCircle,
  },
};

function Toast({ message, type }) {
  const currentToast = toastConfig[type] || toastConfig.info;
  const Icon = currentToast.icon;

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 50);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [message, type]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        fixed
        top-6 right-6z-[100]
        max-w-[calc(100vw-2rem)]
        ${currentToast.bgColor}
        text-white
        px-5 py-4
        rounded-xl
        shadow-2xl
        flex items-center gap-3
        transition-all duration-300 ease-in-out
        ${
          visible
            ? "translate-x-0 opacity-100"
            : "translate-x-10 opacity-0 pointer-events-none"
        }
      `}
    >
      <Icon className="text-xl shrink-0" />

      <span className="font-medium flex-1">
        {message}
      </span>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Close notification"
        className="
          ml-2
          p-1
          rounded-full
          hover:bg-white/20
          transition
        "
      >
        <FaTimes className="text-sm" />
      </button>
    </div>
  );
}

export default Toast;

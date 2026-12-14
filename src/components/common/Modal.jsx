
import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

function Modal({ children, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="
        fixed inset-0
        z-50
        flex items-center justify-center
        bg-slate-950/70
        backdrop-blur-sm
        p-4
      "
      onClick={onClose}
    >
      <div
        className="
          relative
          w-full max-w-xl
          max-h-[90vh]
          overflow-y-auto
          bg-white dark:bg-slate-800
          rounded-2xl
          shadow-2xl
          border border-gray-200 dark:border-slate-700
          transition-colors duration-300
        "
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="
            absolute
            top-4 right-4
            z-10
            w-9 h-9
            flex items-center justify-center
            rounded-full
            bg-gray-100 dark:bg-slate-700
            text-gray-500 dark:text-slate-300
            hover:bg-red-100 dark:hover:bg-red-500/20
            hover:text-red-600 dark:hover:text-red-400
            transition-all duration-200
          "
        >
          <FaTimes className="text-sm" />
        </button>

        {children}
      </div>
    </div>
  );
}

export default Modal;

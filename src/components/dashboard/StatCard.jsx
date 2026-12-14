function StatCard({
  title,
  value,
  icon: Icon,
  growth,
  showButton = true,
}) {
  return (
    <div
      className="
        group relative overflow-hidden
        h-full min-w-0
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        rounded-2xl
        border border-gray-200 dark:border-slate-700
        shadow-sm
        p-5 sm:p-6
        transition-all duration-300
        hover:shadow-lg
        hover:-translate-y-1
        hover:border - [var(--accent-color)]
      "
    >
      {/* Subtle Accent Decoration */}

      <div className="relative flex items-start justify-between gap-3">

        {/* Statistics Information */}
        <div className="min-w-0">
          <p className="
            text-xs sm:text-sm
            font-semibold
            text-slate-500 dark:text-slate-400
            uppercase tracking-wider
          ">
            {title}
          </p>

          <h2 className="
            mt-3
            text-3xl sm:text-4xl
            font-bold tracking-tight
            text-slate-900 dark:text-white
          ">
            {value}
          </h2>
        </div>

        {/* Accent Icon */}
        <div
          className="
            flex h-12 w-12 sm:h-14 sm:w-14
            shrink-0 items-center justify-center
            rounded-2xl
            accent-light-bg accent-text
            text-xl sm:text-2xl
            transition-transform duration-300
            group-hover:scale-110
          "
        >
          <Icon />
        </div>
      </div>

      {/* Growth Information */}
      {(growth || showButton) && (
        <div className="
          relative mt-5 sm:mt-6
          flex flex-wrap items-center
          justify-between gap-2
          border-t border-slate-100 dark:border-slate-700
          pt-4
        ">
          {growth ? (
            <span className="
              text-xs sm:text-sm
              font-medium
              text-slate-500 dark:text-slate-400
            ">
              {growth}
            </span>
          ) : (
            <span />
          )}

          {showButton && (
            <button
              type="button"
              className="
                text-xs sm:text-sm
                font-semibold
                accent-text
                hover:opacity-75
                transition-opacity
              "
            >
              View Details →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default StatCard;

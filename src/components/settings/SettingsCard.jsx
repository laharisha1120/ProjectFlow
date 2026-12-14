
function SettingsCard({ title, children }) {
  return (
    <section
      className="
        h-full min-w-0
        rounded-2xl
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        p-4 sm:p-5 lg:p-6
        shadow-sm
        transition-all duration-200
        hover:shadow-md
        dark:hover:shadow-slate-950/30
      "
    >
      {/* Card Header */}
      <div
        className="
          mb-5 flex items-center gap-3
          border-b border-slate-100 dark:border-slate-700
          pb-3
        "
      >
        <div className="h-6 w-1 shrink-0 rounded-full accent-bg" />

        <h2
          className="
            text-base font-semibold tracking-tight
            text-slate-800 dark:text-white
            sm:text-lg
          "
        >
          {title}
        </h2>
      </div>

      {/* Card Content */}
      <div className="min-w-0">
        {children}
      </div>
    </section>
  );
}

export default SettingsCard;

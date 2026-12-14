function SearchResultItem({
  icon,
  title,
  subtitle,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="
        w-full
        flex
        items-center
        gap-3
        px-4
        py-3
        rounded-xl
        hover:bg-slate-100
        dark:hover:bg-slate-700
        transition-all
        duration-200
        text-left
        group
      "
    >

      {/* Icon */}
      <div
        className="
          w-10
          h-10
          rounded-lg
          accent-light-bg
          flex
          items-center
          justify-center
          accent-text
          shrink-0
          transition-colors
        "
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">

        <h4 className="font-medium text-gray-800 dark:text-white truncate">
          {title}
        </h4>

        {subtitle && (
          <p className="text-sm text-gray-500 dark:text-slate-400 truncate">
            {subtitle}
          </p>
        )}

      </div>

    </button>
  );
}

export default SearchResultItem;

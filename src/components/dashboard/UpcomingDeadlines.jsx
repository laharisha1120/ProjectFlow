
import { HiOutlineCalendarDays } from "react-icons/hi2";

function UpcomingDeadlines({ projects }) {
  const today = new Date();

  const upcomingProjects = projects
    .map((project) => {
      const dueDate = new Date(project.dueDate);

      const daysLeft = Math.ceil(
        (dueDate - today) / (1000 * 60 * 60 * 24)
      );

      return {
        ...project,
        daysLeft,
      };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);

  const getBadgeColor = (daysLeft) => {
    if (daysLeft < 0)
      return "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400";

    if (daysLeft === 0)
      return "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400";

    if (daysLeft <= 3)
      return "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";

    return "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400";
  };

  const getDeadlineText = (daysLeft) => {
    if (daysLeft < 0) return "Overdue";
    if (daysLeft === 0) return "Due Today";
    if (daysLeft === 1) return "1 Day Left";

    return `${daysLeft} Days Left`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section
      className="
        h-full min-w-0
        rounded-2xl
        border border-gray-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        p-4 sm:p-5 lg:p-6
        shadow-sm
        transition-colors duration-300
      "
    >
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <div
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            accent-light-bg accent-text
            text-2xl
          "
        >
          <HiOutlineCalendarDays />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white sm:text-xl">
            Upcoming Deadlines
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Stay on top of your project schedule.
          </p>
        </div>
      </div>

      {/* Empty State */}
      {upcomingProjects.length === 0 ? (
        <div className="py-10 text-center sm:py-12">
          <div className="mb-4 text-5xl">🎉</div>

          <h3 className="text-base font-semibold text-slate-800 dark:text-white">
            You're all caught up!
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            No upcoming project deadlines.
          </p>
        </div>
      ) : (
        /* Deadline List */
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {upcomingProjects.map((project) => (
            <div
              key={project.id}
              className="
                flex flex-col gap-3
                rounded-xl
                px-2 py-4
                transition-colors duration-200
                hover:bg-slate-50
                dark:hover:bg-slate-700/40
                sm:flex-row sm:items-center sm:justify-between
                sm:gap-4 sm:px-3
              "
            >
              {/* Project Details */}
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-slate-800 dark:text-white sm:text-base">
                  {project.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Due: {formatDate(project.dueDate)}
                  </p>

                  <span className="text-xs text-slate-300 dark:text-slate-600">
                    •
                  </span>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {project.status}
                  </p>
                </div>
              </div>

              {/* Deadline Badge */}
              <span
                className={`
                  inline-flex w-fit shrink-0 items-center
                  rounded-lg px-3 py-2
                  text-xs font-semibold
                  ${getBadgeColor(project.daysLeft)}
                `}
              >
                {getDeadlineText(project.daysLeft)}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default UpcomingDeadlines;

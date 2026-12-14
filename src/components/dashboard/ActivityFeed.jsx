import {
  HiOutlineFolder,
  HiOutlineClipboardDocumentList,
  HiOutlineUser,
} from "react-icons/hi2";

function ActivityFeed({
  projects,
  tasks,
  members,
}) {
  const activities = [
    ...projects.slice(-2).reverse().map((project) => ({
      id: `project-${project.id}`,
      type: "Project",
      title: project.title,
      message: "Project created",
    })),

    ...tasks.slice(-2).reverse().map((task) => ({
      id: `task-${task.id}`,
      type: "Task",
      title: task.title,
      message: "Task added",
    })),

    ...members.slice(-2).reverse().map((member) => ({
      id: `member-${member.id}`,
      type: "Member",
      title: member.name,
      message: "Member joined",
    })),
  ];

  const recentActivities = activities.slice(0, 5);

  const getActivityIcon = (type) => {
    switch (type) {
      case "Project":
        return <HiOutlineFolder className="text-xl accent-text" />;

      case "Task":
        return (
          <HiOutlineClipboardDocumentList className="text-xl accent-text" />
        );

      default:
        return <HiOutlineUser className="text-xl accent-text" />;
    }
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
          <HiOutlineClipboardDocumentList />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white sm:text-xl">
            Recent Activity
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Latest updates from your workspace.
          </p>
        </div>
      </div>

      {/* Empty State */}
      {recentActivities.length === 0 ? (
        <div className="py-10 text-center sm:py-12">
          <div className="mb-4 text-5xl">📭</div>

          <h3 className="text-base font-semibold text-slate-800 dark:text-white">
            No Recent Activity
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Your latest updates will appear here.
          </p>
        </div>
      ) : (
        /* Activity List */
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="
                flex items-center gap-3
                rounded-xl
                px-2 py-4
                transition-colors duration-200
                hover:bg-slate-50
                dark:hover:bg-slate-700/40
                sm:gap-4 sm:px-3
              "
            >
              {/* Activity Icon */}
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  accent-light-bg
                "
              >
                {getActivityIcon(activity.type)}
              </div>

              {/* Activity Details */}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {activity.message}
                </p>

                <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {activity.title}
                </p>
              </div>

              {/* Activity Type */}
              <span className="ml-auto shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                {activity.type}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ActivityFeed;

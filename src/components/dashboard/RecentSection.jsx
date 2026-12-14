
import ProjectCard from "../projects/ProjectCard";
import TaskCard from "../tasks/TaskCard";
import RecentMemberCard from "./RecentMemberCard";

function RecentSection({
  projects,
  tasks,
  members,
}) {
  const sectionHeading = (title, description) => (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        <div className="h-6 w-1 rounded-full accent-bg" />

        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          {title}
        </h2>
      </div>

      <p className="mt-2 pl-4 text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );

  const emptyState = (icon, title, description) => (
    <div
      className="
        flex min-h-48 flex-col items-center justify-center
        rounded-2xl
        border border-dashed border-slate-300 dark:border-slate-700
        bg-white dark:bg-slate-800
        px-5 py-8
        text-center
        transition-colors duration-300
      "
    >
      <div className="mb-3 text-4xl">{icon}</div>

      <h3 className="text-base font-semibold text-slate-800 dark:text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );

  return (
    <div className="space-y-9">

      {/* Recent Projects */}
      <section>
        {sectionHeading(
          "Recent Projects",
          "Your latest project updates."
        )}

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.length === 0 ? (
            emptyState(
              "📂",
              "No Projects Yet",
              "Create your first project to get started."
            )
          ) : (
            projects
              .slice(-3)
              .reverse()
              .map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  showActions={false}
                />
              ))
          )}
        </div>
      </section>

      {/* Recent Tasks and Team Members */}
      <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-2">

        {/* Recent Tasks */}
        <section className="min-w-0">
          {sectionHeading(
            "Recent Tasks",
            "Tasks you've recently created."
          )}

          <div className="space-y-4">
            {tasks.length === 0 ? (
              emptyState(
                "📋",
                "No Tasks Yet",
                "Create your first task to get started."
              )
            ) : (
              tasks
                .slice(-3)
                .reverse()
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    showActions={false}
                  />
                ))
            )}
          </div>
        </section>

        {/* Recent Team Members */}
        <section className="min-w-0">
          {sectionHeading(
            "Team Members",
            "Recently added members."
          )}

          <div className="space-y-4">
            {members.length === 0 ? (
              emptyState(
                "👥",
                "No Team Members Yet",
                "Add your team members."
              )
            ) : (
              members
                .slice(-3)
                .reverse()
                .map((member) => (
                  <RecentMemberCard
                    key={member.id}
                    member={member}
                    showActions={false}
                  />
                ))
            )}
          </div>
        </section>

      </div>
    </div>
  );
}

export default RecentSection;

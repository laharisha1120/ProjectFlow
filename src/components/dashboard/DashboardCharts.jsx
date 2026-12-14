
import ProjectStatusChart from "./ProjectStatusChart";
import TaskStatusChart from "./TaskStatusChart";
import TeamRoleChart from "./TeamRoleChart";

function DashboardCharts({
  projects,
  tasks,
  members,
}) {
  return (
    <section
      className="
        mt-8
        min-w-0
        space-y-8
        text-slate-800 dark:text-white
        transition-colors duration-300
      "
    >
      {/* Analytics Heading */}
      <div>
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full accent-bg" />

          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            Workspace Analytics
          </h2>
        </div>

        <p className="mt-2 pl-4 text-sm text-slate-500 dark:text-slate-400">
          Visual insights into your projects, tasks, and team.
        </p>
      </div>

      {/* Project and Task Charts */}
      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
        <div className="min-w-0">
          <ProjectStatusChart projects={projects} />
        </div>

        <div className="min-w-0">
          <TaskStatusChart tasks={tasks} />
        </div>
      </div>

      {/* Team Role Chart */}
      <div className="min-w-0">
        <TeamRoleChart members={members} />
      </div>
    </section>
  );
}

export default DashboardCharts;

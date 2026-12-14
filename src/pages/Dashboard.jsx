import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardHeader from "../components/dashboard/DashboardHeader";

import DashboardCharts from "../components/dashboard/DashboardCharts";
import RecentSection from "../components/dashboard/RecentSection";
import UpcomingDeadlines from "../components/dashboard/UpcomingDeadlines";
import ActivityFeed from "../components/dashboard/ActivityFeed";

import { useProjects } from "../hooks/useProjects";
import { useTasks } from "../hooks/useTasks";
import { useTeam } from "../hooks/useTeam";

function Dashboard() {
  const { projects } = useProjects();
  const { tasks } = useTasks();
  const { members } = useTeam();

  return (
    <div className="w-full min-h-screen p-3 space-y-8 bg-gray-50 dark:bg-slate-900 text-slate-800 dark:text-white transition-colors duration-300">

      {/* Dashboard Header */}
      <DashboardHeader />

      {/* Statistics Cards */}
      <DashboardStats
        projects={projects}
        tasks={tasks}
        members={members}
      />

      {/* Deadlines and Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <UpcomingDeadlines
          projects={projects}
        />

        <ActivityFeed
          projects={projects}
          tasks={tasks}
          members={members}
        />

      </div>

      {/* Recent Projects and Tasks */}
      <RecentSection
        projects={projects}
        tasks={tasks}
        members={members}
      />

      {/* Analytics Charts */}
      <DashboardCharts
        projects={projects}
        tasks={tasks}
        members={members}
      />

    </div>
  );
}

export default Dashboard;

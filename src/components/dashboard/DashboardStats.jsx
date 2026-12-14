
import StatCard from "./StatCard";

import {
  FaFolder,
  FaTasks,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

function DashboardStats({
  projects,
  tasks,
  members,
}) {
  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const totalMembers = members.length;

  const activeMembers = members.filter(
    (member) => member.status === "Active"
  ).length;

  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    {
      id: 1,
      title: "Projects",
      value: totalProjects,
      icon: FaFolder,
      growth: `${completedProjects} completed`,
    },
    {
      id: 2,
      title: "Tasks",
      value: totalTasks,
      icon: FaTasks,
      growth: `${completedTasks} completed`,
    },
    {
      id: 3,
      title: "Members",
      value: totalMembers,
      icon: FaUsers,
      growth: `${activeMembers} active`,
    },
    {
      id: 4,
      title: "Completion",
      value: `${completionPercentage}%`,
      icon: FaCheckCircle,
      growth: "Overall progress",
      showButton: false,
    },
  ];

  return (
    <section
      className="
        grid grid-cols-1
        gap-4
        sm:grid-cols-2
        lg:grid-cols-4
        lg:gap-5
        items-stretch
      "
    >
      {stats.map((stat) => (
        <div key={stat.id} className="min-w-0">
          <StatCard {...stat} />
        </div>
      ))}
    </section>
  );
}

export default DashboardStats;

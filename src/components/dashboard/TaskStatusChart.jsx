
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function TaskStatusChart({ tasks }) {
  const chartData = [
    {
      status: "To Do",
      count: tasks.filter(
        (task) => task.status === "To Do"
      ).length,
    },
    {
      status: "In Progress",
      count: tasks.filter(
        (task) => task.status === "In Progress"
      ).length,
    },
    {
      status: "Completed",
      count: tasks.filter(
        (task) => task.status === "Completed"
      ).length,
    },
  ];

  const isDark = document.documentElement.classList.contains("dark");

  return (
    <section
      className="
        h-full min-w-0
        rounded-2xl
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        p-4 sm:p-5 lg:p-6
        shadow-sm
        transition-colors duration-300
      "
    >
      {/* Chart Header */}
      <div className="mb-5">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 rounded-full accent-bg" />

          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            Task Status
          </h2>
        </div>

        <p className="mt-2 pl-4 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Overview of tasks by their current status.
        </p>
      </div>

      {/* Bar Chart */}
      <div className="w-full" style={{ height: "350px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? "#334155" : "#e2e8f0"}
              vertical={false}
            />

            <XAxis
              dataKey="status"
              tick={{
                fill: isDark ? "#cbd5e1" : "#64748b",
                fontSize: 11,
              }}
              axisLine={{
                stroke: isDark ? "#475569" : "#cbd5e1",
              }}
              tickLine={false}
              interval={0}
            />

            <YAxis
              allowDecimals={false}
              tick={{
                fill: isDark ? "#cbd5e1" : "#64748b",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{
                fill: isDark ? "#334155" : "#f1f5f9",
                opacity: 0.5,
              }}
              contentStyle={{
                backgroundColor: isDark ? "#1e293b" : "#ffffff",
                border: `1px solid ${isDark ? "#475569" : "#e2e8f0"}`,
                borderRadius: "12px",
                color: isDark ? "#f8fafc" : "#1e293b",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              itemStyle={{
                color: isDark ? "#f8fafc" : "#1e293b",
                fontSize: 13,
              }}
              labelStyle={{
                color: isDark ? "#cbd5e1" : "#64748b",
                marginBottom: 4,
              }}
            />

            <Bar
              dataKey="count"
              name="Tasks"
              fill="var(--accent-color)"
              radius={[8, 8, 0, 0]}
              maxBarSize={55}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default TaskStatusChart;

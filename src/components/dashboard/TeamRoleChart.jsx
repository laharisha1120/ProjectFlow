
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function TeamRoleChart({ members }) {
  const chartData = [
    {
      role: "Frontend",
      count: members.filter(
        (member) => member.role === "Frontend"
      ).length,
    },
    {
      role: "Backend",
      count: members.filter(
        (member) => member.role === "Backend"
      ).length,
    },
    {
      role: "Full Stack",
      count: members.filter(
        (member) => member.role === "Full Stack"
      ).length,
    },
    {
      role: "UI/UX",
      count: members.filter(
        (member) => member.role === "UI/UX"
      ).length,
    },
    {
      role: "QA",
      count: members.filter(
        (member) => member.role === "QA"
      ).length,
    },
    {
      role: "Manager",
      count: members.filter(
        (member) => member.role === "Manager"
      ).length,
    },
  ];

  const filteredChartData = chartData.filter(
    (item) => item.count > 0
  );

  const isDark = document.documentElement.classList.contains("dark");

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#14B8A6",
  ];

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
            Team Role Distribution
          </h2>
        </div>

        <p className="mt-2 pl-4 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Breakdown of team members by their roles.
        </p>
      </div>

      {/* Empty State */}
      {filteredChartData.length === 0 ? (
        <div
          className="
            flex flex-col items-center justify-center
            text-center
          "
          style={{ minHeight: "280px" }}
        >
          <div className="mb-3 text-5xl">👥</div>

          <h3 className="font-semibold text-slate-800 dark:text-white">
            No Team Data Available
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Add team members to view role distribution.
          </p>
        </div>
      ) : (
        /* Pie Chart */
        <div className="w-full" style={{ height: "350px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={filteredChartData}
                dataKey="count"
                nameKey="role"
                cx="50%"
                cy="45%"
                outerRadius="65%"
                paddingAngle={3}
                cornerRadius={5}
                label={{
                  fill: isDark ? "#f8fafc" : "#334155",
                  fontSize: 12,
                }}
                labelLine={{
                  stroke: isDark ? "#94a3b8" : "#64748b",
                }}
              >
                {filteredChartData.map((entry, index) => (
                  <Cell
                    key={entry.role}
                    fill={COLORS[index % COLORS.length]}
                    stroke={isDark ? "#1e293b" : "#ffffff"}
                    strokeWidth={2}
                  />
                ))}
              </Pie>

              <Tooltip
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
              />

              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                wrapperStyle={{
                  color: isDark ? "#cbd5e1" : "#475569",
                  fontSize: "12px",
                  paddingTop: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default TeamRoleChart;

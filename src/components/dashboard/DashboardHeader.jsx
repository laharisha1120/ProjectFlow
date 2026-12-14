
function DashboardHeader() {
  const now = new Date();
  const hour = now.getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  const formattedDate = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="
        bg-white dark:bg-slate-800
        rounded-2xl
        border border-gray-200 dark:border-slate-700
        shadow-sm
        p-5 sm:p-6 lg:p-8
        transition-colors duration-300
      "
    >
      <div className="flex items-center justify-between gap-4">

        {/* Left Section */}
        <div className="min-w-0">

          <p className="text-sm font-medium accent-text mb-2">
            YOUR WORKSPACE
          </p>

          <h1 className="
            text-2xl sm:text-3xl lg:text-4xl
            font-bold tracking-tight
            text-gray-900 dark:text-white
          ">
            {greeting} 👋
          </h1>

          <p className="
            text-sm sm:text-base lg:text-lg
            text-gray-500 dark:text-slate-400
            mt-2 sm:mt-3
            leading-relaxed
          ">
            Welcome back to{" "}
            <span className="font-semibold accent-text">
              ProjectFlow
            </span>.
            Here's what's happening in your workspace today.
          </p>

          <p className="
            text-xs sm:text-sm
            text-slate-400 dark:text-slate-500
            mt-3
          ">
            {formattedDate}
          </p>

        </div>

        {/* Right Section */}
        <div
          className="
            hidden md:flex
            items-center justify-center
            w-16 h-16 lg:w-20 lg:h-20
            shrink-0
            rounded-2xl
            accent-light-bg
            transition-colors duration-300
          "
        >
          <span className="text-3xl lg:text-4xl">🚀</span>
        </div>

      </div>
    </div>
  );
}

export default DashboardHeader;

import CalendarEvent from "./CalendarEvent";

function CalendarDay({
    day,
    currentDate,
    projects = [],
    tasks = [],
    setSelectedDate,
    setSelectedProjects,
    setSelectedTasks,
}) {
    if (day === null) {
        return <div className="min-h-28 sm:min-h-36" />;
    }

    const today = new Date();

    const isToday =
        day === today.getDate() &&
        currentDate.getMonth() === today.getMonth() &&
        currentDate.getFullYear() === today.getFullYear();

    const allEvents = [
        ...projects.map((project) => ({
            type: "project",
            item: project,
        })),

        ...tasks.map((task) => ({
            type: "task",
            item: task,
        })),
    ];

    const handleDayClick = () => {
        const date = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            day
        );

        const formattedDate = date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });

        setSelectedDate(formattedDate);
        setSelectedProjects(projects);
        setSelectedTasks(tasks);
    };

    return (
        <div
            onClick={handleDayClick}
            className={`
                min-h-28 sm:min-h-36
                rounded-xl
                p-1.5 sm:p-2.5
                border
                flex flex-col
                transition-all duration-200

                ${
                    isToday
                        ? "border-[var(--accent-color)] bg-[var(--accent-light)] dark:bg-slate-700/80 shadow-sm"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                }

                ${
                    allEvents.length > 0
                        ? "cursor-pointer hover:shadow-md hover:border-[var(--accent-color)] hover:-translate-y-0.5"
                        : ""
                }
            `}
        >
            {/* Date Number */}
            <div className="flex items-center justify-between">
                <p
                    className={`
                        w-7 h-7
                        flex items-center justify-center
                        rounded-full
                        text-xs sm:text-sm font-bold

                        ${
                            isToday
                                ? "accent-bg text-white shadow-sm"
                                : "text-slate-700 dark:text-slate-200"
                        }
                    `}
                >
                    {day}
                </p>

                {allEvents.length > 0 && (
                    <span className="
                        text-[10px] sm:text-xs
                        font-medium
                        text-slate-400 dark:text-slate-500
                    ">
                        {allEvents.length}
                    </span>
                )}
            </div>

            {/* Events */}
            <div className="mt-2 sm:mt-3 space-y-1 flex-1 min-w-0">
                {allEvents.slice(0, 3).map((event, index) => (
                    <CalendarEvent
                        key={`${event.type}-${event.item.id ?? index}`}
                        type={event.type}
                        item={event.item}
                    />
                ))}

                {allEvents.length > 3 && (
                    <p className="
                        text-[10px] sm:text-xs
                        font-semibold
                        text-slate-500 dark:text-slate-400
                        mt-1
                    ">
                        +{allEvents.length - 3} more
                    </p>
                )}
            </div>
        </div>
    );
}

export default CalendarDay;

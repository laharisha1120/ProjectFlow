import CalendarDay from "./CalendarDay";

function CalendarGrid({
    currentDate,
    projects,
    tasks,
    setSelectedDate,
    setSelectedProjects,
    setSelectedTasks,
}) {
    const firstDayOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
    );

    const startingDay = firstDayOfMonth.getDay();

    const daysInMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0
    ).getDate();

    const calendarCells = [];

    for (let i = 0; i < startingDay; i++) {
        calendarCells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        calendarCells.push(day);
    }

    return (
        <div className="
            w-full
            bg-white dark:bg-slate-800
            rounded-2xl
            border border-slate-200 dark:border-slate-700
            shadow-sm
            p-3 sm:p-5 lg:p-6
            transition-colors duration-300
        ">

            {/* Weekday Header */}
            <div className="
                grid grid-cols-7
                mb-3 sm:mb-4
                border-b border-slate-200 dark:border-slate-700
                pb-3 sm:pb-4
            ">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div
                        key={day}
                        className="
                            text-center
                            text-[10px] sm:text-xs
                            font-bold
                            uppercase
                            tracking-wider
                            text-slate-400 dark:text-slate-500
                        "
                    >
                        <span className="sm:hidden">
                            {day.charAt(0)}
                        </span>

                        <span className="hidden sm:inline">
                            {day}
                        </span>
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="
                grid grid-cols-7
                gap-1.5 sm:gap-2 lg:gap-3
            ">
                {calendarCells.map((day, index) => {
                    if (day === null) {
                        return (
                            <CalendarDay
                                key={index}
                                day={null}
                            />
                        );
                    }

                    const currentCellDate = new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth(),
                        day
                    );

                    const dayProjects = projects.filter((project) => {
                        const projectDate = new Date(project.dueDate);

                        return (
                            projectDate.getFullYear() === currentCellDate.getFullYear() &&
                            projectDate.getMonth() === currentCellDate.getMonth() &&
                            projectDate.getDate() === currentCellDate.getDate()
                        );
                    });

                    const dayTasks = tasks.filter((task) => {
                        const taskDate = new Date(task.dueDate);

                        return (
                            taskDate.getFullYear() === currentCellDate.getFullYear() &&
                            taskDate.getMonth() === currentCellDate.getMonth() &&
                            taskDate.getDate() === currentCellDate.getDate()
                        );
                    });

                    return (
                        <CalendarDay
                            key={index}
                            day={day}
                            currentDate={currentDate}
                            projects={dayProjects}
                            tasks={dayTasks}
                            setSelectedDate={setSelectedDate}
                            setSelectedProjects={setSelectedProjects}
                            setSelectedTasks={setSelectedTasks}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default CalendarGrid;

import CalendarHeader from "../components/calendar/CalendarHeader";
import CalendarGrid from "../components/calendar/CalendarGrid";
import EventDrawer from "../components/calendar/EventDrawer";

import { useState } from "react";
import { useProjects } from "../hooks/useProjects";
import { useTasks } from "../hooks/useTasks";

function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const { projects } = useProjects();
    const { tasks } = useTasks();

    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedProjects, setSelectedProjects] = useState([]);
    const [selectedTasks, setSelectedTasks] = useState([]);

    const handleCloseDrawer = () => {
        setSelectedDate(null);
        setSelectedProjects([]);
        setSelectedTasks([]);
    };

    return (
        <div className="
            w-full min-h-screen
            p-3 sm:p-4 lg:p-5
            text-slate-800 dark:text-white
            transition-colors duration-300
        ">
            {/* Page Header */}
            <div className="
                flex flex-col sm:flex-row
                sm:items-center sm:justify-between
                gap-3
                mb-6 sm:mb-8
            ">
                <div>
                    <h1 className="
                        text-2xl sm:text-3xl
                        font-bold
                        text-slate-900 dark:text-white
                        tracking-tight
                    ">
                        Calendar
                    </h1>

                    <p className="
                        text-sm sm:text-base
                        text-slate-500 dark:text-slate-400
                        mt-1
                    ">
                        Track project deadlines and task schedules.
                    </p>
                </div>

                <div className="
                    inline-flex items-center gap-2
                    w-fit
                    px-3 py-2
                    rounded-xl
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    text-sm font-medium
                    text-slate-600 dark:text-slate-300
                    shadow-sm
                ">
                    <span className="w-2 h-2 rounded-full accent-bg"></span>
                    Project & Task Schedule
                </div>
            </div>

            {/* Calendar Content */}
            <div className="
                space-y-5 sm:space-y-6
                w-full
            ">
                <CalendarHeader
                    currentDate={currentDate}
                    setCurrentDate={setCurrentDate}
                />

                <CalendarGrid
                    currentDate={currentDate}
                    projects={projects}
                    tasks={tasks}
                    setSelectedDate={setSelectedDate}
                    setSelectedProjects={setSelectedProjects}
                    setSelectedTasks={setSelectedTasks}
                />

                <EventDrawer
                    selectedDate={selectedDate}
                    selectedProjects={selectedProjects}
                    selectedTasks={selectedTasks}
                    onClose={handleCloseDrawer}
                />
            </div>
        </div>
    );
}

export default Calendar;

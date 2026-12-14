import { FaTimes, FaUsers, FaCheckCircle } from "react-icons/fa";

function EventDrawer({
    selectedDate,
    selectedProjects = [],
    selectedTasks = [],
    onClose,
}) {
    if (!selectedDate) return null;

    const projects = Array.isArray(selectedProjects)
        ? selectedProjects
        : [];

    const tasks = Array.isArray(selectedTasks)
        ? selectedTasks
        : [];

    return (
        <div className="
            fixed inset-0 z-50
            flex justify-end
            animate-fadeIn
        ">

            {/* Background Overlay */}
            <div
                className="
                    absolute inset-0
                    bg-black/50
                    backdrop-blur-sm
                "
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className="
                    relative z-10
                    w-full sm:w-[420px]
                    max-w-full h-full
                    bg-white dark:bg-slate-800
                    border-l border-slate-200 dark:border-slate-700
                    shadow-2xl
                    p-5 sm:p-6
                    overflow-y-auto
                    transition-colors duration-300
                "
            >

                {/* Header */}
                <div className="
                    flex justify-between items-center
                    mb-7 pb-5
                    border-b border-slate-200 dark:border-slate-700
                ">
                    <div>
                        <p className="
                            text-xs font-semibold uppercase tracking-wider
                            text-slate-400 dark:text-slate-500
                            mb-1
                        ">
                            Calendar Events
                        </p>

                        <h2 className="
                            text-xl sm:text-2xl
                            font-bold
                            text-slate-800 dark:text-white
                        ">
                            Daily Schedule
                        </h2>

                        <p className="
                            text-sm text-slate-500 dark:text-slate-400
                            mt-1
                        ">
                            {selectedDate}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close drawer"
                        className="
                            w-10 h-10 rounded-xl
                            flex items-center justify-center
                            text-slate-500 dark:text-slate-400
                            bg-slate-100 dark:bg-slate-700
                            hover:bg-red-100 hover:text-red-600
                            dark:hover:bg-red-950 dark:hover:text-red-400
                            transition-all duration-200
                        "
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Projects */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="
                                font-bold text-lg
                                text-slate-800 dark:text-white
                            ">
                                Projects
                            </h3>

                            <p className="
                                text-xs text-slate-400 dark:text-slate-500
                                mt-0.5
                            ">
                                Project deadlines
                            </p>
                        </div>

                        <span className="
                            text-xs font-bold
                            px-3 py-1.5
                            rounded-lg
                            bg-blue-100 text-blue-700
                            dark:bg-blue-950 dark:text-blue-300
                        ">
                            {projects.length}
                        </span>
                    </div>

                    {projects.length === 0 ? (
                        <div className="
                            rounded-xl border border-dashed
                            border-slate-200 dark:border-slate-700
                            p-4 text-center
                        ">
                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                No projects scheduled for this date.
                            </p>
                        </div>
                    ) : (
                        projects.map((project, index) => (
                            <div
                                key={project.id ?? `project-${index}`}
                                className="
                                    mb-3 rounded-xl
                                    border border-blue-200 dark:border-blue-900
                                    bg-blue-50 dark:bg-blue-950/30
                                    p-4
                                    transition-all duration-200
                                    hover:shadow-sm
                                "
                            >
                                <div className="flex items-start gap-2 min-w-0">
                                    <div className="
                                        w-2.5 h-2.5 rounded-full
                                        bg-blue-500 shrink-0 mt-1.5
                                    " />

                                    <p className="
                                        min-w-0
                                        font-semibold
                                        text-blue-900 dark:text-white
                                        text-sm sm:text-base
                                        leading-6 break-words
                                    ">
                                        {project.title || "Untitled Project"}
                                    </p>
                                </div>

                                <span className="
                                    inline-block mt-3 px-3 py-1
                                    rounded-lg
                                    bg-white dark:bg-slate-800
                                    text-blue-700 dark:text-blue-300
                                    text-xs font-semibold
                                ">
                                    {project.status || "No status"}
                                </span>

                                <p className="
                                    text-sm text-slate-600 dark:text-slate-300
                                    mt-3 flex items-center gap-2
                                ">
                                    <FaUsers className="text-slate-400" />
                                    {project.members ?? 0} Members
                                </p>
                            </div>
                        ))
                    )}
                </section>

                {/* Tasks */}
                <section className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="
                                font-bold text-lg
                                text-slate-800 dark:text-white
                            ">
                                Tasks
                            </h3>

                            <p className="
                                text-xs text-slate-400 dark:text-slate-500
                                mt-0.5
                            ">
                                Scheduled task deadlines
                            </p>
                        </div>

                        <span className="
                            text-xs font-bold
                            px-3 py-1.5
                            rounded-lg
                            bg-emerald-100 text-emerald-700
                            dark:bg-emerald-950 dark:text-emerald-300
                        ">
                            {tasks.length}
                        </span>
                    </div>

                    {tasks.length === 0 ? (
                        <div className="
                            rounded-xl border border-dashed
                            border-slate-200 dark:border-slate-700
                            p-4 text-center
                        ">
                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                No tasks scheduled for this date.
                            </p>
                        </div>
                    ) : (
                        tasks.map((task, index) => (
                            <div
                                key={task.id ?? `task-${index}`}
                                className="
                                    mb-3 rounded-xl
                                    border border-emerald-200 dark:border-emerald-900
                                    bg-emerald-50 dark:bg-emerald-950/30
                                    p-4
                                    transition-all duration-200
                                    hover:shadow-sm
                                "
                            >
                                <div className="flex items-start gap-2 min-w-0">
                                    <FaCheckCircle className="
                                        text-emerald-600 dark:text-emerald-400
                                        shrink-0 mt-1
                                    " />

                                    <p className="
                                        min-w-0
                                        font-semibold
                                        text-emerald-900 dark:text-white
                                        text-sm sm:text-base
                                        leading-6 break-words
                                    ">
                                        {task.title || "Untitled Task"}
                                    </p>
                                </div>

                                <div className="
                                    mt-3 space-y-2
                                    text-sm text-slate-600 dark:text-slate-300
                                ">
                                    <p>
                                        <span className="font-medium">Status:</span>{" "}
                                        {task.status || "Not specified"}
                                    </p>

                                    <p>
                                        <span className="font-medium">Priority:</span>{" "}
                                        {task.priority || "Not specified"}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </section>
            </div>
        </div>
    );
}

export default EventDrawer;

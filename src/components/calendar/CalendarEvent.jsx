function CalendarEvent({ type, item }) {
    let styles = "";
    let dotColor = "";
    let label = "";

    if (type === "project") {
        styles = `
            bg-blue-50 text-blue-700
            dark:bg-blue-950/50 dark:text-blue-300
        `;
        dotColor = "bg-blue-500";
        label = "Project";
    } else {
        switch (item.status) {
            case "Completed":
                styles = `
                    bg-emerald-50 text-emerald-700
                    dark:bg-emerald-950/40 dark:text-emerald-300
                `;
                dotColor = "bg-emerald-500";
                break;

            case "In Progress":
                styles = `
                    bg-amber-50 text-amber-700
                    dark:bg-amber-950/40 dark:text-amber-300
                `;
                dotColor = "bg-amber-500";
                break;

            default:
                styles = `
                    bg-slate-100 text-slate-700
                    dark:bg-slate-700 dark:text-slate-300
                `;
                dotColor = "bg-slate-500";
        }

        label = `Task${item.status ? ` • ${item.status}` : ""}`;
    }

    return (
        <div
            title={`${label}: ${item.title}`}
            className={`
                ${styles}
                flex items-center gap-1.5
                w-full min-w-0
                rounded-md
                px-1.5 sm:px-2
                py-1
                text-[10px] sm:text-[11px]
                font-medium
                truncate
                cursor-pointer
                transition-all duration-200
                hover:shadow-sm
            `}
        >
            <span
                className={`
                    w-1.5 h-1.5
                    min-w-1.5
                    rounded-full
                    ${dotColor}
                `}
            />

            <span className="truncate">
                {item.title}
            </span>
        </div>
    );
}

export default CalendarEvent;

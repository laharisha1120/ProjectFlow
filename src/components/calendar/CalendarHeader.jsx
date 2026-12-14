import {
    HiChevronLeft,
    HiChevronRight,
} from "react-icons/hi2";

function CalendarHeader({ currentDate, setCurrentDate }) {

    const handlePreviousMonth = () => {
        setCurrentDate(
            new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() - 1,
                1
            )
        );
    };

    const handleNextMonth = () => {
        setCurrentDate(
            new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() + 1,
                1
            )
        );
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    return (
        <div className="
            flex flex-col sm:flex-row
            sm:items-center sm:justify-between
            gap-4
            bg-white dark:bg-slate-800
            border border-slate-200 dark:border-slate-700
            rounded-2xl
            shadow-sm
            px-4 sm:px-6
            py-4
            transition-colors duration-300
        ">

            {/* Month and Year */}
            <div>
                <p className="
                    text-xs font-semibold uppercase tracking-wider
                    text-slate-400 dark:text-slate-500
                    mb-1
                ">
                    Calendar Overview
                </p>

                <h2 className="
                    text-xl sm:text-2xl
                    font-bold
                    text-slate-800 dark:text-white
                    tracking-tight
                ">
                    {currentDate.toLocaleString("default", {
                        month: "long",
                        year: "numeric",
                    })}
                </h2>
            </div>

            {/* Navigation Buttons */}
            <div className="
                flex items-center gap-2 sm:gap-3
                w-full sm:w-auto
            ">

                {/* Today Button */}
                <button
                    onClick={handleToday}
                    className="
                        px-4 py-2.5
                        rounded-xl
                        accent-light-bg accent-text
                        text-sm font-semibold
                        hover:opacity-80
                        transition-all duration-200
                    "
                >
                    Today
                </button>

                {/* Previous Month */}
                <button
                    onClick={handlePreviousMonth}
                    aria-label="Previous month"
                    className="
                        w-10 h-10
                        rounded-xl
                        border border-slate-200 dark:border-slate-600
                        bg-white dark:bg-slate-800
                        text-slate-600 dark:text-slate-300
                        flex items-center justify-center
                        hover:accent-bg hover:text-white
                        hover:border-transparent
                        transition-all duration-200
                    "
                >
                    <HiChevronLeft size={21} />
                </button>

                {/* Next Month */}
                <button
                    onClick={handleNextMonth}
                    aria-label="Next month"
                    className="
                        w-10 h-10
                        rounded-xl
                        border border-slate-200 dark:border-slate-600
                        bg-white dark:bg-slate-800
                        text-slate-600 dark:text-slate-300
                        flex items-center justify-center
                        hover:accent-bg hover:text-white
                        hover:border-transparent
                        transition-all duration-200
                    "
                >
                    <HiChevronRight size={21} />
                </button>

            </div>
        </div>
    );
}

export default CalendarHeader;


import getInitials from "../../utils/getInitials";
import roleColors from "../../utils/roleColors";
import memberStatusColors from "../../utils/memberStatusColors";

function RecentMemberCard({ member }) {
  return (
    <div
      className="
        group
        flex min-w-0 items-center gap-4
        rounded-2xl
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        p-4 sm:p-5
        shadow-sm
        transition-all duration-300
        hover:-translate-y-0.5
        hover:shadow-md
      "
    >
      {/* Member Avatar */}
      <div
        className="
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl
          accent-bg
          text-lg font-bold text-white
          shadow-sm
          transition-transform duration-300
          group-hover:scale-105
          sm:h-14 sm:w-14
        "
      >
        {getInitials(member.name)}
      </div>

      {/* Member Details */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-semibold text-slate-800 dark:text-white sm:text-lg">
          {member.name}
        </h3>

        {/* Role and Status */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={`
              inline-flex items-center
              rounded-lg
              px-2.5 py-1
              text-xs font-medium
              ${roleColors[member.role] || "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}
            `}
          >
            {member.role}
          </span>

          <span
            className={`
              inline-flex items-center
              gap-1.5
              rounded-lg
              px-2.5 py-1
              text-xs font-medium
              ${memberStatusColors[member.status] || "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}
            `}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {member.status}
          </span>
        </div>
      </div>
    </div>
  );
}

export default RecentMemberCard;

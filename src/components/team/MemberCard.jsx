import { FaEdit, FaTrash } from "react-icons/fa";
import getInitials from "../../utils/getInitials";
import roleColors from "../../utils/roleColors";
import memberStatusColors from "../../utils/memberStatusColors";
import { useRef, useEffect } from "react";

function MemberCard({
    member,
    highlight,
    onEdit = () => {},
    onDelete = () => {},
    showActions = true,
}) {
    const cardRef = useRef();

    useEffect(() => {
        if (highlight && cardRef.current) {
            cardRef.current.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }
    }, [highlight]);

    const initials = getInitials(member.name);

    const roleBadge =
        roleColors[member.role] ||
        "bg-gray-100 text-gray-700";

    const statusBadge =
        memberStatusColors[member.status] ||
        "bg-gray-100 text-gray-700";

    return (
        <div
            ref={cardRef}
            className={`
                bg-white dark:bg-slate-800
                border border-gray-100 dark:border-slate-700
                rounded-2xl
                shadow-md
                p-6
                hover:shadow-xl
                hover:-translate-y-2
                transition-all duration-300
                flex flex-col items-center text-center
                ${highlight
                    ? "ring-2 accent-border accent-light-bg"
                    : ""
                }
            `}
        >
            {/* Avatar */}
            <div
                className="
                    w-20 h-20
                    rounded-full
                    accent-bg
                    text-white
                    flex items-center justify-center
                    text-3xl font-bold
                    shadow-lg
                    mb-4
                "
            >
                {initials}
            </div>

            {/* Name */}
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                {member.name}
            </h2>

            {/* Email */}
            <a
                href={`mailto:${member.email}`}
                className="
                    mt-2
                    accent-text
                    hover:underline
                    break-all
                "
            >
                {member.email}
            </a>

            {/* Role */}
            <span
                className={`
                    mt-5
                    inline-flex items-center
                    px-4 py-2
                    rounded-full
                    text-sm font-semibold
                    ${roleBadge}
                `}
            >
                {member.role}
            </span>

            {/* Status */}
            <span
                className={`
                    mt-4
                    inline-flex items-center gap-2
                    px-4 py-2
                    rounded-full
                    text-sm font-semibold
                    ${statusBadge}
                `}
            >
                <span className="w-2 h-2 rounded-full bg-current"></span>
                {member.status}
            </span>

            {/* Divider and Actions */}
            {showActions && (
                <>
                    <div className="w-full border-t border-gray-200 dark:border-slate-700 mt-8 mb-5">   </div>
                    <div className="flex justify-center gap-6">
                        {/* Edit */}
                        <button
                            onClick={() => onEdit(member)}
                            aria-label={`Edit ${member.name}`}
                            className="
                                w-11 h-11
                                rounded-full
                                flex items-center justify-center
                                accent-light-bg accent-text
                                hover:accent-bg hover:text-white
                                transition-all duration-300
                            "
                        >
                            <FaEdit />
                        </button>

                        {/* Delete */}
                        <button
                            onClick={() => onDelete(member)}
                            aria-label={`Delete ${member.name}`}
                            className="
                                w-11 h-11
                                rounded-full
                                flex items-center justify-center
                                bg-red-100 text-red-600
                                hover:bg-red-600 hover:text-white
                                dark:bg-red-950 dark:text-red-400
                                dark:hover:bg-red-600 dark:hover:text-white
                                transition-all duration-300
                            "
                        >
                            <FaTrash />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default MemberCard;


import SearchResultItem from "./SearchResultItem";

import {
  FiFolder,
  FiCheckSquare,
  FiUser,
} from "react-icons/fi";

function SearchDropdown({
  filteredProjects,
  filteredTasks,
  filteredMembers,
  onSelect,
}) {
  const hasResults =
    filteredProjects.length > 0 ||
    filteredTasks.length > 0 ||
    filteredMembers.length > 0;

  // No results
  if (!hasResults) {
    return (
      <div className="
        absolute top-16 left-0 w-full
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        rounded-2xl
        border border-gray-200 dark:border-slate-700
        shadow-xl
        p-6
        z-50
      ">
        <p className="text-center text-gray-500 dark:text-slate-400">
          No results found.
        </p>
      </div>
    );
  }

  return (
    <div className="
      absolute top-16 left-0 w-full
      bg-white dark:bg-slate-800
      text-slate-800 dark:text-white
      rounded-2xl
      border border-gray-200 dark:border-slate-700
      shadow-xl
      overflow-hidden
      z-50
    ">

      {/* Projects */}
      {filteredProjects.length > 0 && (
        <>
          <div className="px-5 pt-4 pb-2">
            <p className="text-xs uppercase tracking-wider text-gray-400 dark:text-slate-400">
              Projects
            </p>
          </div>

          {filteredProjects.map((project) => (
            <SearchResultItem
              key={project.id}
              icon={<FiFolder />}
              title={project.title}
              subtitle={project.status}
              onClick={() =>
                onSelect({
                  type: "project",
                  item: project,
                })
              }
            />
          ))}
        </>
      )}

      {filteredTasks.length > 0 && (
        <>
          <hr className="mx-4 border-gray-100 dark:border-slate-700" />

          {/* Tasks */}
          <div className="px-5 pt-4 pb-2">
            <p className="text-xs uppercase tracking-wider text-gray-400 dark:text-slate-400">
              Tasks
            </p>
          </div>

          {filteredTasks.map((task) => (
            <SearchResultItem
              key={task.id}
              icon={<FiCheckSquare />}
              title={task.title}
              subtitle={`${task.priority} Priority`}
              onClick={() =>
                onSelect({
                  type: "task",
                  item: task,
                })
              }
            />
          ))}
        </>
      )}

      {filteredMembers.length > 0 && (
        <>
          <hr className="mx-4 border-gray-100 dark:border-slate-700" />

          {/* Members */}
          <div className="px-5 pt-4 pb-2">
            <p className="text-xs uppercase tracking-wider text-gray-400 dark:text-slate-400">
              Members
            </p>
          </div>

          {filteredMembers.map((member) => (
            <SearchResultItem
              key={member.id}
              icon={<FiUser />}
              title={member.name}
              subtitle={member.role}
              onClick={() =>
                onSelect({
                  type: "member",
                  item: member,
                })
              }
            />
          ))}
        </>
      )}

    </div>
  );
}

export default SearchDropdown;

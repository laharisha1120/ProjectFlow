import { useProjects } from "./useProjects";
import { useTasks } from "./useTasks";
import { useTeam } from "./useTeam";

function useGlobalSearch(query) {
    const { projects } = useProjects();

    const { tasks } = useTasks();

    const { members } = useTeam();

    const searchQuery = query.trim().toLowerCase();

    if (!searchQuery) {
        return {
            filteredProjects: [],
            filteredTasks: [],
            filteredMembers: [],
        };
    }

    const filteredProjects = projects.filter((project) =>
        project.title
            .toLowerCase()
            .includes(searchQuery)
    ).slice(0, 5);

    const filteredTasks = tasks.filter((task) =>
        task.title
            .toLowerCase()
            .includes(searchQuery)
    ).slice(0, 5);

    const filteredMembers = members.filter((member) =>
        member.name
            .toLowerCase()
            .includes(searchQuery)
    ).slice(0, 5);

    return {
        filteredProjects,
        filteredTasks,
        filteredMembers,
    };
}

export default useGlobalSearch;
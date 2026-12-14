
import {
  createContext,
  useState,
  useEffect,
} from "react";

import { projectsData } from "../data/projectsData";

export const ProjectContext = createContext();

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects) {
      try {
        return JSON.parse(savedProjects);
      } catch {
        return projectsData;
      }
    }

    return projectsData;
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = (newProject) => {
    setProjects((previousProjects) => [
      ...previousProjects,
      newProject,
    ]);
  };

  const updateProject = (updatedProject) => {
    setProjects((previousProjects) =>
      previousProjects.map((project) =>
        project.id === updatedProject.id
          ? updatedProject
          : project
      )
    );
  };

  const deleteProject = (projectId) => {
    setProjects((previousProjects) =>
      previousProjects.filter(
        (project) => project.id !== projectId
      )
    );
  };

  // Replace all projects during data import.
  const replaceProjects = (newProjects) => {
    localStorage.setItem("projects", JSON.stringify(newProjects));
    setProjects(newProjects);
  };

  // Restore original sample projects.
  const resetProjects = () => {
    localStorage.setItem("projects", JSON.stringify(projectsData));
    setProjects(projectsData);
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
        replaceProjects,
        resetProjects,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

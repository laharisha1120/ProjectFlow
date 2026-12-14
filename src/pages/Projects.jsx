
import { useState, useEffect } from "react";
import { useToast } from "../hooks/useToast";
import { useProjects } from "../hooks/useProjects";
import { useLocation } from "react-router-dom";

import ProjectForm from "../components/projects/ProjectForm";
import ProjectCard from "../components/projects/ProjectCard";
import Modal from "../components/common/Modal";
import Toast from "../components/common/Toast";

function Projects() {
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
  } = useProjects();

  const location = useLocation();

  const [selectedProjectId, setSelectedProjectId] =
    useState(location.state?.selectedProjectId);

  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const { toast, showToast } = useToast();

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    if (!selectedProjectId) return;

    const timer = setTimeout(() => {
      setSelectedProjectId(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [selectedProjectId]);

  const handleAddProject = (newProject) => {
    addProject(newProject);
    showToast("Project Added Successfully!");
  };

  const handleUpdateProject = (updatedProject) => {
    updateProject(updatedProject);
    showToast("Project Updated Successfully!");
  };

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setShowForm(true);
  };

  const handleDeleteClick = (project) => {
    setSelectedProject(project);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedProject(null);
  };

  const handleDeleteProject = () => {
    if (!selectedProject) return;

    deleteProject(selectedProject.id);
    handleCloseDeleteModal();
    showToast("Project Deleted Successfully!");
  };

  const handleShowForm = () => {
    setSelectedProject(null);
    setShowForm((previous) => !previous);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedProject(null);
  };

  return (
    <>
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
        />
      )}

      <div className="min-h-screen space-y-7 text-slate-800 dark:text-white transition-colors duration-300">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

          <div>
            <p className="text-sm font-semibold accent-text mb-2">
              WORKSPACE
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Projects
            </h1>

            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Manage your projects, track progress, and stay organized.
            </p>
          </div>

          <button
            onClick={handleShowForm}
            className="
              inline-flex items-center justify-center gap-2
              accent-bg
              text-white
              font-semibold
              px-5 py-3
              rounded-xl
              shadow-sm
              hover:opacity-90
              hover:shadow-md
              active:scale-[0.98]
              transition-all duration-200
              w-full sm:w-auto
            "
          >
            <span className="text-lg">
              {showForm ? "✕" : "+"}
            </span>
            {showForm ? "Cancel" : "Add Project"}
          </button>

        </div>

        {/* Search and Filter Section */}
        <div className="
          bg-white dark:bg-slate-800
          border border-slate-200 dark:border-slate-700
          rounded-2xl
          shadow-sm
          p-4 sm:p-5
          transition-colors duration-300
        ">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            <div className="flex flex-col sm:flex-row gap-3 flex-1">

              {/* Search */}
              <div className="relative flex-1">
                <span className="
                  absolute left-4 top-1/2 -translate-y-1/2
                  text-slate-400
                  text-lg
                ">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="
                    w-full
                    border border-slate-200 dark:border-slate-600
                    bg-slate-50 dark:bg-slate-900
                    text-slate-800 dark:text-white
                    placeholder-slate-400 dark:placeholder-slate-500
                    rounded-xl
                    pl-11 pr-4 py-3
                    outline-none
                    focus:ring-2 focus:ring-[var(--accent-color)]
                    focus:border-[var(--accent-color)]
                    transition-all duration-200
                  "
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="
                  w-full sm:w-48
                  border border-slate-200 dark:border-slate-600
                  bg-slate-50 dark:bg-slate-900
                  text-slate-800 dark:text-white
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:ring-2 focus:ring-[var(--accent-color)]
                  focus:border-[var(--accent-color)]
                  transition-all duration-200
                  cursor-pointer
                "
              >
                <option value="All">All Status</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

            {/* Project Count */}
            <p className="
              text-sm font-medium
              text-slate-500 dark:text-slate-400
              whitespace-nowrap
            ">
              Showing{" "}
              <span className="font-bold accent-text">
                {filteredProjects.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-700 dark:text-white">
                {projects.length}
              </span>{" "}
              projects
            </p>

          </div>
        </div>

        {/* Add / Edit Project Modal */}
        {showForm && (
          <Modal onClose={handleCloseForm}>
            <ProjectForm
              project={selectedProject}
              onAddProject={handleAddProject}
              onUpdateProject={handleUpdateProject}
              onClose={handleCloseForm}
            />
          </Modal>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <Modal onClose={handleCloseDeleteModal}>
            <div
              className="
                w-full max-w-[420px]
                bg-white dark:bg-slate-800
                text-slate-800 dark:text-white
                rounded-2xl
                p-6
                border border-gray-200 dark:border-slate-700
                shadow-xl
              "
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 grid place-items-center text-xl mb-4">
                !
              </div>

              <h2 className="text-xl sm:text-2xl font-bold mb-3">
                Delete Project
              </h2>

              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-800 dark:text-white">
                  {selectedProject?.title}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-7">

                <button
                  onClick={handleCloseDeleteModal}
                  className="
                    px-5 py-2.5
                    rounded-xl
                    border border-slate-300 dark:border-slate-600
                    hover:bg-slate-100 dark:hover:bg-slate-700
                    font-medium
                    transition
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeleteProject}
                  className="
                    px-5 py-2.5
                    rounded-xl
                    bg-red-600
                    text-white
                    font-semibold
                    hover:bg-red-700
                    active:scale-[0.98]
                    transition
                  "
                >
                  Delete Project
                </button>

              </div>
            </div>
          </Modal>
        )}

        {/* Projects Grid */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          2xl:grid-cols-4
          gap-5 lg:gap-6
          items-start
        ">

          {filteredProjects.length === 0 ? (
            <div className="
              col-span-full
              bg-white dark:bg-slate-800
              text-slate-800 dark:text-white
              rounded-2xl
              border border-dashed
              border-gray-300 dark:border-slate-600
              shadow-sm
              p-8 sm:p-12
              text-center
            ">
              <div className="
                w-14 h-14
                mx-auto mb-4
                rounded-2xl
                accent-light-bg
                grid place-items-center
                text-2xl
              ">
                📁
              </div>

              <h2 className="text-xl sm:text-2xl font-bold">
                No Projects Found
              </h2>

              <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                We couldn't find any projects matching your search or selected status. Try changing your search or filter.
              </p>

              {(searchTerm || statusFilter !== "All") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("All");
                  }}
                  className="
                    mt-5
                    accent-text
                    font-semibold
                    hover:underline
                    transition
                  "
                >
                  Clear Search and Filters
                </button>
              )}
            </div>
          ) : (
            filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                highlight={project.id === selectedProjectId}
                onEdit={handleEditProject}
                onDelete={handleDeleteClick}
              />
            ))
          )}

        </div>
      </div>
    </>
  );
}

export default Projects;

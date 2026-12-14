
import { useState, useEffect } from "react";
import { useToast } from "../hooks/useToast";
import { useTasks } from "../hooks/useTasks";
import { useLocation } from "react-router-dom";

import TaskCard from "../components/tasks/TaskCard";
import TaskForm from "../components/tasks/TaskForm";

import Modal from "../components/common/Modal";
import Toast from "../components/common/Toast";

function Tasks() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const location = useLocation();

  const [selectedTaskId, setSelectedTaskId] =
    useState(location.state?.selectedTaskId);

  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const { toast, showToast } = useToast();

  useEffect(() => {
    if (!selectedTaskId) return;

    const timer = setTimeout(() => {
      setSelectedTaskId(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [selectedTaskId]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleAddTask = (newTask) => {
    addTask(newTask);
    showToast("Task Added Successfully!");
  };

  const handleUpdateTask = (updatedTask) => {
    updateTask(updatedTask);
    showToast("Task Updated Successfully!");
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  const handleDeleteClick = (task) => {
    setSelectedTask(task);
    setShowDeleteModal(true);
  };

  const handleDeleteTask = () => {
    if (!selectedTask) return;

    deleteTask(selectedTask.id);
    handleCloseDeleteModal();
    showToast("Task Deleted Successfully!");
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedTask(null);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedTask(null);
  };

  const handleShowForm = () => {
    setSelectedTask(null);
    setShowForm((previous) => !previous);
  };

  const filterClass = `
    w-full
    border border-slate-200 dark:border-slate-600
    bg-slate-50 dark:bg-slate-900
    text-slate-800 dark:text-white
    rounded-xl
    px-4 py-3
    outline-none
    focus:ring-2 focus:ring-[var(--accent-color)]
    focus:border-[var(--accent-color)]
    transition-all duration-200
  `;

  return (
    <>
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
        />
      )}

      <div className="
        min-h-screen
        space-y-7
        text-slate-800 dark:text-white
        transition-colors duration-300
      ">

        {/* Page Header */}
        <div className="
          flex flex-col sm:flex-row
          sm:items-center sm:justify-between
          gap-5
        ">

          <div>
            <p className="text-sm font-semibold accent-text mb-2">
              WORKSPACE
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tasks
            </h1>

            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Organize your work, manage priorities, and track task progress.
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
            {showForm ? "Cancel" : "Add Task"}
          </button>

        </div>
        
        <div className="
          flex flex-col
          lg:flex-row
          lg:items-center
          justify-between
          gap-4
        ">
          <div className="
            flex flex-col
            sm:flex-row
            gap-3
            flex-1
            min-w-0
          ">
            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <span className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-slate-400 text-lg
              ">
                ⌕
              </span>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`
                  ${filterClass}
                  pl-11
                  placeholder-slate-400 dark:placeholder-slate-500
                `}
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${filterClass} sm:w-48 shrink-0`}
            >
              <option value="All">All Status</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className={`${filterClass} sm:w-48 shrink-0`}
            >
              <option value="All">All Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Task Count */}
          <p className="
            text-sm font-medium
            text-slate-500 dark:text-slate-400
            whitespace-nowrap
          ">
            Showing{" "}
            <span className="font-bold accent-text">
              {filteredTasks.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-700 dark:text-white">
              {tasks.length}
            </span>{" "}
            tasks
          </p>
        </div>

        {/* Add / Edit Task Modal */}
        {showForm && (
          <Modal onClose={handleCloseForm}>
            <TaskForm
              task={selectedTask}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onClose={handleCloseForm}
            />
          </Modal>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <Modal onClose={handleCloseDeleteModal}>
            <div className="
              w-full max-w-[420px]
              bg-white dark:bg-slate-800
              text-slate-800 dark:text-white
              rounded-2xl
              p-6
              border border-gray-200 dark:border-slate-700
              shadow-xl
            ">

              <div className="
                w-12 h-12
                rounded-xl
                bg-red-50 dark:bg-red-500/10
                text-red-600
                grid place-items-center
                text-xl
                mb-4
              ">
                !
              </div>

              <h2 className="text-xl sm:text-2xl font-bold mb-3">
                Delete Task
              </h2>

              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-800 dark:text-white">
                  {selectedTask?.title}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="
                flex flex-col-reverse sm:flex-row
                justify-end gap-3
                mt-7
              ">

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
                  onClick={handleDeleteTask}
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
                  Delete Task
                </button>

              </div>
            </div>
          </Modal>
        )}

        {/* Tasks Grid */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          2xl:grid-cols-4
          gap-6
          items-start
        ">
          {filteredTasks.length === 0 ? (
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
                📋
              </div>

              <h2 className="text-xl sm:text-2xl font-bold">
                No Tasks Found
              </h2>

              <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                We couldn't find any tasks matching your search or selected filters. Try changing your search or filters.
              </p>

              {(searchTerm || statusFilter !== "All" || priorityFilter !== "All") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("All");
                    setPriorityFilter("All");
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
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                highlight={task.id === selectedTaskId}
                onEdit={handleEditTask}
                onDelete={handleDeleteClick}
              />
            ))
          )}

        </div>
      </div>
    </>
  );
}

export default Tasks;

import { useState, useEffect } from "react";
import { useTeam } from "../hooks/useTeam";
import { useLocation } from "react-router-dom";

import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaBriefcase,
} from "react-icons/fa";

import StatCard from "../components/dashboard/StatCard";
import MemberCard from "../components/team/MemberCard";
import MemberForm from "../components/team/MemberForm";

import Modal from "../components/common/Modal";
import Toast from "../components/common/Toast";

function Team() {
  const {
    members,
    addMember,
    updateMember,
    deleteMember,
  } = useTeam();

  const location = useLocation();

  const [selectedTeamId, setSelectedTeamId] =
    useState(location.state?.selectedTeamId);

  const [showForm, setShowForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });
  };

  useEffect(() => {
    if (!selectedTeamId) return;

    const timer = setTimeout(() => {
      setSelectedTeamId(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [selectedTeamId]);

  const filteredMembers = members.filter((member) => {
    const searchValue = searchTerm.toLowerCase().trim();

    const matchesSearch =
      member.name?.toLowerCase().includes(searchValue) ||
      member.email?.toLowerCase().includes(searchValue) ||
      member.role?.toLowerCase().includes(searchValue);
      
    const matchesRole =
      roleFilter === "All" ||
      member.role === roleFilter;

    const matchesStatus =
      statusFilter === "All" ||
      member.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalMembers = members.length;

  const activeMembers = members.filter(
    (member) => member.status === "Active"
  ).length;

  const inactiveMembers = members.filter(
    (member) => member.status === "Inactive"
  ).length;

  const totalRoles = new Set(
    members.map((member) => member.role)
  ).size;

  const teamStats = [
    {
      title: "Total Members",
      value: totalMembers,
      icon: FaUsers,
    },
    {
      title: "Active Members",
      value: activeMembers,
      icon: FaUserCheck,
    },
    {
      title: "Inactive Members",
      value: inactiveMembers,
      icon: FaUserTimes,
    },
    {
      title: "Roles",
      value: totalRoles,
      icon: FaBriefcase,
    },
  ];

  const handleAddMember = (newMember) => {
    addMember(newMember);
    showToast("Member Added Successfully!");
  };

  const handleUpdateMember = (updatedMember) => {
    updateMember(updatedMember);
    showToast("Member Updated Successfully!");
  };

  const handleEditMember = (member) => {
    setSelectedMember(member);
    setShowForm(true);
  };

  const handleDeleteClick = (member) => {
    setSelectedMember(member);
    setShowDeleteModal(true);
  };

  const handleDeleteMember = () => {
    if (!selectedMember) return;

    deleteMember(selectedMember.id);
    handleCloseDeleteModal();
    showToast("Member Deleted Successfully!");
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedMember(null);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedMember(null);
  };

  const handleShowForm = () => {
    setSelectedMember(null);
    setShowForm((previous) => !previous);
  };

  return (
    <>
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
        />
      )}

      <div className="
        space-y-7
        text-slate-800 dark:text-white
        transition-colors duration-300
      ">

        {/* Page Header */}
        <div className="
          flex flex-col sm:flex-row
          justify-between items-start sm:items-center
          gap-4
        ">
          <div>
            <p className="text-sm font-semibold accent-text mb-2">
              WORKSPACE
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Team Management
            </h1>

            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Manage your team members, roles, and availability.
            </p>
          </div>

          <button
            onClick={handleShowForm}
            className="
              accent-bg
              text-white
              px-6 py-3
              rounded-xl
              font-semibold
              shadow-sm
              hover:opacity-90
              active:scale-95
              transition-all duration-200
            "
          >
            {showForm ? "✖ Cancel" : "+ Add Member"}
          </button>
        </div>

        {/* Team Statistics */}
        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-4 lg:gap-5
          items-stretch
        ">
          {teamStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              showButton={false}
            />
          ))}
        </div>
        
        {/* Search and Filters */}
        <div className="
          flex flex-col lg:flex-row
          gap-3
          p-4
          rounded-2xl
          bg-slate-100 dark:bg-slate-800
          border border-slate-200 dark:border-slate-700
        ">
          {/* Search */}
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="
              flex-1 min-w-0
              w-full
              border border-slate-200 dark:border-slate-600
              bg-white dark:bg-slate-800
              text-slate-800 dark:text-white
              placeholder-slate-400 dark:placeholder-slate-500
              rounded-xl
              px-4 py-3
              outline-none
              focus:ring-2
              focus:ring-[var(--accent-color)]
              focus:border-[var(--accent-color)]
              transition-all duration-200
            "
          />
          {/* Role Filter */}
          <div className="relative w-full lg:w-48 shrink-0">
            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="
                w-full appearance-none
                border border-slate-200 dark:border-slate-600
                bg-white dark:bg-slate-800
                text-slate-800 dark:text-white
                rounded-xl
                pl-4 pr-11 py-3
                outline-none
                focus:ring-2
                focus:ring-[var(--accent-color)]
                focus:border-[var(--accent-color)]
                transition-all duration-200
                cursor-pointer
              "
            >
              <option value="All">All Roles</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Full Stack">Full Stack</option>
              <option value="UI/UX">UI/UX</option>
              <option value="QA">QA</option>
              <option value="Manager">Manager</option>
            </select>

            <span className="
              pointer-events-none
              absolute right-4 top-1/2
              -translate-y-1/2
              text-slate-600 dark:text-slate-300
            ">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </span>
          </div>

          {/* Status Filter */}
          <div className="relative w-full lg:w-48 shrink-0">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="
                w-full appearance-none
                border border-slate-200 dark:border-slate-600
                bg-white dark:bg-slate-800
                text-slate-800 dark:text-white
                rounded-xl
                pl-4 pr-11 py-3
                outline-none
                focus:ring-2
                focus:ring-[var(--accent-color)]
                focus:border-[var(--accent-color)]
                transition-all duration-200
                cursor-pointer
              "
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <span className="
              pointer-events-none
              absolute right-4 top-1/2
              -translate-y-1/2
              text-slate-600 dark:text-slate-300
            ">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </span>
          </div>

          {/* Member Count */}
          <div className="
            flex items-center justify-center
            text-sm font-medium
            text-slate-500 dark:text-slate-400
            whitespace-nowrap
            px-2
          ">
            Showing
            <span className="accent-text font-bold mx-1">
              {filteredMembers.length}
            </span>
            of {members.length} members
          </div>

        </div>

        {/* Add / Edit Member Modal */}
        {showForm && (
          <Modal onClose={handleCloseForm}>
            <MemberForm
              member={selectedMember}
              onAddMember={handleAddMember}
              onUpdateMember={handleUpdateMember}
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
              border border-slate-200 dark:border-slate-700
              shadow-xl
              p-6
            ">
              <h2 className="text-2xl font-bold mb-4">
                Delete Member
              </h2>

              <p className="text-slate-600 dark:text-slate-300">
                Are you sure you want to delete
                <span className="font-semibold">
                  {" "}{selectedMember?.name}
                </span>
                ?
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCloseDeleteModal}
                  className="
                    px-5 py-2.5
                    rounded-xl
                    border border-slate-300 dark:border-slate-600
                    hover:bg-slate-100 dark:hover:bg-slate-700
                    transition
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeleteMember}
                  className="
                    px-5 py-2.5
                    rounded-xl
                    bg-red-600
                    text-white
                    hover:bg-red-700
                    transition
                  "
                >
                  Delete
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Team Members Grid */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-5
          items-start
        ">
          {filteredMembers.length === 0 ? (
            <div className="
              col-span-full
              bg-white dark:bg-slate-800
              text-slate-800 dark:text-white
              rounded-2xl
              border border-dashed
              border-slate-300 dark:border-slate-600
              p-10
              text-center
            ">
              <div className="text-5xl mb-4">
                👥
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold">
                No Members Found
              </h2>

              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            filteredMembers.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                highlight={member.id === selectedTeamId}
                onEdit={handleEditMember}
                onDelete={handleDeleteClick}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Team;

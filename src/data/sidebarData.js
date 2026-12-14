import {
  FaHome,
  FaFolder,
  FaTasks,
  FaUsers,
  FaCalendar,
  FaCog,
} from "react-icons/fa";

export const sidebarData = [
  {
    name: "Dashboard",
    path: "/",
    icon: FaHome,
    end: true,
  },
  {
    name: "Projects",
    path: "/projects",
    icon: FaFolder,
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: FaTasks,
  },
  {
    name: "Team",
    path: "/team",
    icon: FaUsers,
  },
  {
    name: "Calendar",
    path: "/calendar",
    icon: FaCalendar,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: FaCog,
  },
];
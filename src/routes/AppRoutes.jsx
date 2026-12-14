import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import Tasks from "../pages/Tasks";
import Team from "../pages/Team";
import Calendar from "../pages/Calendar";
import Settings from "../pages/Settings";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Application */}
        <Route path="/" element={<MainLayout />}>

          <Route index element={<Dashboard />} />

          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetails />} />

          <Route path="tasks" element={<Tasks />} />

          <Route path="team" element={<Team />} />

          <Route path="calendar" element={<Calendar />} />

          <Route path="settings" element={<Settings />} />

        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";

// Existing contexts
import { ProjectProvider } from "./context/ProjectContext";
import { TaskProvider } from "./context/TaskContext";
import { TeamProvider } from "./context/TeamContext.jsx";

// New Theme Context
import { ThemeProvider } from "./context/ThemeContext";


createRoot(document.getElementById("root")).render(

  <StrictMode>

    <ThemeProvider>

      <ProjectProvider>

        <TaskProvider>

          <TeamProvider>

            <App />

          </TeamProvider>

        </TaskProvider>

      </ProjectProvider>

    </ThemeProvider>

  </StrictMode>

);

# ProjectFlow – Project Management System

ProjectFlow is a responsive project management web application built using React, Vite, and Tailwind CSS. It provides a centralized interface for managing projects, tasks, team members, deadlines, and application preferences.

## Features

- **Dashboard:** View project statistics, task progress, charts, recent activity, and upcoming deadlines.
- **Project Management:** Create, view, edit, delete, and filter projects.
- **Task Management:** Organize tasks with status and priority tracking.
- **Team Management:** Manage team members, roles, and availability.
- **Calendar:** View and manage project-related events and deadlines.
- **Global Search:** Quickly search projects, tasks, and team members.
- **Settings:** Customize profile information, themes, accent colors, notifications, and security preferences.
- **Data Management:** Export, import, and reset application data.
- **Responsive Design:** Use the application across desktop, tablet, and mobile screens.
- **Dark Mode:** Switch between light, dark, and system themes.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| JavaScript | Application logic |
| Vite 8 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive design |
| React Router DOM 7 | Client-side routing |
| React Icons | Icons |
| Recharts 3 | Dashboard charts |
| Context API | State management |
| Local Storage | Client-side data persistence |
| ESLint | Code quality and linting |

## Project Structure

```text
projectflow-react/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── calendar/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── settings/
│   │   ├── tasks/
│   │   ├── team/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd projectflow-react
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access ProjectFlow.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Runs ESLint checks |
| `npm run preview` | Previews the production build |

## Data Storage

ProjectFlow currently uses browser Local Storage to persist application data and preferences.

The application does not currently use a backend server or centralized database. Data is stored locally in the user's browser.

## Future Enhancements

- Backend and database integration
- User authentication and authorization
- Real-time team collaboration
- Cloud-based data synchronization
- Email and deadline notifications

## Author

**Surya Laharisha**

- GitHub: https://github.com/laharisha1120
- LinkedIn: https://www.linkedin.com/in/laharisha-surya-b89165293/

---

If you find this project useful, feel free to explore the repository!
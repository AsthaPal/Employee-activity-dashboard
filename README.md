# Remote Work Collaboration Dashboard

A modern, responsive, and interactive enterprise-grade dashboard designed for remote teams. This application provides real-time insights into team activity, task management, meeting schedules, and overall productivity analytics.

## ✨ Key Features

- **Real-Time Monitoring:** Simulated live tracking of team member statuses, online presence, and current activities.
- **Task Management:** Track project progress, upcoming deadlines, and task assignments.
- **Meeting Management:** View scheduled meetings and daily agendas at a glance.
- **Dashboard Analytics:** Comprehensive data visualization using interactive charts to track productivity trends and team performance.
- **Modern UI/UX:** A highly polished, responsive interface built with Tailwind CSS, featuring smooth micro-animations and a sleek dark/light aesthetic.

## 📁 Project Structure

The project follows a modular architecture inside the `src` directory:

```
src/
├── components/       # Reusable UI elements
│   ├── dashboard/    # Dashboard-specific components (charts, stats, activity feeds)
│   ├── layout/       # Application layout components (sidebar, header)
│   └── ui/           # Generic UI components (buttons, inputs, cards)
├── data/             # Mock data and static configurations
├── store/            # Zustand state management slices
├── types/            # TypeScript type definitions (if applicable)
├── utils/            # Helper functions and utilities
├── App.jsx           # Main application component routing
├── index.css         # Global Tailwind CSS configurations and styles
└── main.jsx          # Application entry point
```

## 🛠️ Technologies Used

This project is built using a modern frontend stack to ensure high performance and an excellent developer experience:

- **Framework:** [React 19](https://react.dev/) powered by [Vite](https://vitejs.dev/) for lightning-fast HMR and optimized builds.
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) for utility-first, highly customizable styling, along with `clsx` and `tailwind-merge` for dynamic class management.
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) for lightweight, fast, and scalable global state.
- **Data Visualization:** [Recharts](https://recharts.org/) for building interactive and responsive charts.
- **Animations:** [Framer Motion](https://www.framer.com/motion/) for smooth, declarative UI animations.
- **Icons:** [Lucide React](https://lucide.dev/) for beautiful, consistent iconography.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine (v18 or higher is recommended).

### Installation

1. **Clone the repository** (if applicable) or navigate to the project folder:
   ```bash
   cd "New folder" # or your project directory name
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run preview`: Bootstraps a local web server to preview the production build.
- `npm run lint`: Runs ESLint to find and fix problems in your code.

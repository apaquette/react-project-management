# React Project Manager

A client-side project management application built with React. Create projects, organize tasks, and track project due dates through a simple interface.

## Features

- **Project Management:** Create projects with a title, description, and due date.
- **Project Navigation:** Browse and switch between projects using the sidebar.
- **Task Management:** Add and remove tasks associated with individual projects.
- **Input Validation:** Validate project and task inputs with modal dialogs.
- **Reusable Components:** Build the interface using reusable React components.
- **Responsive Styling:** Style the application using Tailwind CSS.

## Technology Stack

- **React 19** – Component-based UI and state management.
- **JavaScript** – Application logic and event handling.
- **Vite** – Development server and production build tooling.
- **Tailwind CSS** – Utility-first styling.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/apaquette/react-project-management.git
cd react-project-management
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local URL provided by Vite.

### Production Build

Generate a production build:

```bash
npm run build
```

The generated application will be available in the `dist` directory.

Preview the production build locally:

```bash
npm run preview
```

## Implementation Notes

This application uses React state to manage projects and their associated tasks. Data is currently held in memory and is not persisted between browser sessions.

The project was developed as a practical learning exercise while working through **React - The Complete Guide**.

## License

No open-source license is currently provided. The code and included assets remain subject to their respective copyright terms.
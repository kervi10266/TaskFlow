# TaskFlow – Task Manager App

A simple and responsive Task Manager built with React, Context API, and Tailwind CSS.

## Features

- Add new tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks (All, Pending, Completed)
- View total, completed, and pending tasks
- Save tasks using LocalStorage
- Responsive UI

## Tech Stack

- React.js
- Context API
- React Hooks (useState, useEffect, useContext)
- Tailwind CSS
- JavaScript
- Vite

## Project Structure

```text
src/
├── context/
│   ├── TaskContext.jsx
│   └── useTasks.js
├── components/
│   ├── Navbar.jsx
│   ├── Stats.jsx
│   ├── AddTask.jsx
│   ├── TaskItem.jsx
│   └── TaskList.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

```bash
git clone YOUR_REPOSITORY_URL
cd task-manager
npm install
npm run dev
```

## Learning Outcomes

- Understanding React Context API
- Managing global state
- Creating and using custom hooks
- Component communication
- Working with LocalStorage
- Building reusable components

## Author

Developed as a React practice project to understand Context API and global state management.

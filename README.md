# React To-Do List Application

This project is a simple To-Do List application built with React for practicing state management.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as completed
- Form validation for task name and description
- Persist tasks using localStorage
- Clean and responsive user interface

## Project Structure

- `App.js` → main app logic and state
- `TaskForm.js` → form for adding and editing tasks
- `TaskList.js` → displays all tasks
- `TaskItem.js` → displays a single task

## How to Run Locally

1. Clone the repository
2. Open the project folder in VS Code
3. Run:

```bash
npm install
npm start

4.Open the browser at http://localhost:3000

## Notes
Tasks are saved in the browser using localStorage
Editing a task pre-fills the form with its current details
Completed tasks are visually distinguished from active tasks


---

## What to say if your marker asks about state management

You can explain it like this:

- `useState` is used to manage the task list and the currently edited task.
- `useEffect` is used to load tasks from `localStorage` when the app starts.
- another `useEffect` saves tasks whenever the task list changes.
- form state is managed inside `TaskForm`.
- the app follows component-based structure for clean state flow.

---

## Optional improvement for extra marks

If you want to impress your marker more, add task filtering:

- All
- Completed
- Active

That is optional, so first make the main version work perfectly.

---

## Very important copy-paste order

Do this in order:

1. create project
2. replace `src/index.js`
3. replace `src/App.js`
4. create `components/TaskForm.js`
5. create `components/TaskList.js`
6. create `components/TaskItem.js`
7. replace `src/App.css`
8. run:

```bash
npm start
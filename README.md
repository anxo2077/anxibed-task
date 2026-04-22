# Anxibed Tasks

A simple browser-based to-do list app — Project 3 of SWDV-141.

## Technologies Used

- **React** — component-based UI and state management
- **Bootstrap 5** — responsive grid and navbar layout (CDN)
- **Vite** — development build tool
- **react-router-dom** — client-side routing between pages

## How I Used the Framework and Library

React manages the task list through `useState` in the Home page, with individual components (`TaskInput`, `TaskList`, `TaskItem`) keeping each piece of the UI isolated and reusable. Bootstrap provides the responsive grid so the input and button stack on mobile and sit side-by-side on wider screens, plus the navbar collapse behavior.

## Reflection

This is an early build based on my Project 2 design packet. During development I made some adjustments to the design since the original colors weren't quite what I had in mind — I ended up going with a white and lilac theme that felt more clean and fitting for the app. I focused on getting the core task features working — add, toggle, and delete — with clean component separation. Future projects (4, 5, 6) will expand on this foundation with persistence, filtering, and additional features.

## How to Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

Student: Andres Sanchez · SWDV-141

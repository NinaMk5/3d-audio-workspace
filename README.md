# 3D Audio Workspace

A 3D acoustic layout editor built with React and Three.js. Use it to place, inspect and interact with virtual speakers in a simple scene—designed as a foundation for more advanced spatial audio tools.

## Features

- 3D scene rendering with React Three Fiber and Three.js
- Grid-based spatial reference and orbit camera controls
- Clickable speaker objects with visual selection feedback
- Inspector panel for viewing and editing speaker parameters (position)
- Centralized state with Zustand for consistent UI and scene data

## Technologies

- React
- Vite
- Three.js
- React Three Fiber
- @react-three/drei
- Zustand

## Project Structure (important files)

src/
- components/
	- Scene.jsx      — 3D scene and canvas setup
	- Speaker.jsx    — speaker mesh and interaction
	- UI/Inspector.jsx — selection inspector and controls
- store/
	- useSceneStore.js — global state (speakers, selection)
- App.jsx
- main.jsx

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173 (or the port shown by Vite).



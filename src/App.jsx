import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Scene from "./components/Scene";
import Inspector  from "./components/UI/Inspector";
export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Scene />
      <Inspector />
    </div>
  );
}
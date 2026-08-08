// Archivo de entrada de la aplicación.
// Este archivo monta el componente raíz (`App`) en el elemento DOM con id `root`.
// Se usa `StrictMode` para activar comprobaciones adicionales de React en desarrollo.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// `createRoot` es la API moderna de React 18+ para montar la app.
// El non-null assertion `!` indica a TypeScript que `getElementById('root')`
// no devolverá `null` en tiempo de ejecución en este proyecto.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

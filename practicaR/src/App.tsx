// Componente raíz de la aplicación.
// Aquí importamos y usamos varios componentes locales: `PrimerComponent`,
// `Card` y `Boton`. Los props que pasamos a `Card` y `Boton` son ejemplos de
// cómo comunicar datos desde el padre hacia componentes hijos.
import PrimerComponent from "./componentes/primerComponent";
import "./App.css";
import Card from "./componentes/Card";
import Boton from "./componentes/Boton";
import TemaContextoProvedor from "./react-context/TemaContextoProvedor";
import ComponenteTema from "./react-context/ComponenteTema";
import CambiarTema from "./react-context/CambiarTema";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./react-router/ReactRouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Create a client
const queryClient = new QueryClient()

function App() {
  return (
    <>
    

    <QueryClientProvider client={queryClient}>
        {/* Componente que muestra un pequeño ejemplo con estado local */}
      <PrimerComponent />

      {/* Card recibe `nombre` y `edad` como props; en TypeScript idealmente
          tiparíamos esos props en la definición del componente `Card`. */}
      <Card nombre="Keril Valle" edad={19} />

      {/* Botón con texto recibido por props. Podemos extenderlo para
          recibir handlers como `onClick` si se necesita interacción. */}
      <Boton texto="Haz clic aquí" />

      <TemaContextoProvedor>
        {/* Aquí irían los componentes que necesitan acceso al contexto */}
        <ComponenteTema />
        <CambiarTema />
      </TemaContextoProvedor>
      
      <RouterProvider router={router} />
      
    </QueryClientProvider>
    
    </>
  );
}

export default App;

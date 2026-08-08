// Este componente demuestra el uso de `useState` para mantener estado local.
// Nota: aunque el archivo se llame `primerComponent`, al exportarlo por defecto
// podemos importarlo con cualquier nombre (por ejemplo `PrimerComponent`).
import { useState } from "react";

// Constante que solo se usa para mostrar texto dentro del componente.
const FirstComponent = "Primer Componente";

/*
  Componente funcional:
  - `Feliz` es el estado booleano que indica el ánimo.
  - `setFeliz` actualiza el estado.
  - `Animo` alterna el estado entre true/false cuando se hace clic.
*/
const primerComponent = () => {
  let [Feliz, setFeliz] = useState(true);
  
  const Animo = () => {
    // Alterna el estado actual: si es true pasa a false, y viceversa.
    setFeliz((Feliz ? false : true));
  };

  return (
    <div>
      {/* Muestra un título y el estado actual del ánimo */}
      <h1>Estoy usando react y este es {FirstComponent}</h1>
      <p>Me haces sentir que {Feliz ? "Estoy feliz" : "No estoy feliz"}</p>
      {/* Botón que dispara la función para cambiar el estado */}
      <button onClick={Animo}>Cambiar ánimo</button>
    </div>
  );
};

export default primerComponent;

import {  useContext } from "react"
import TemaContexto from "./temacontext"

const CambiarTema = () => {

    const CambioTema=useContext(TemaContexto);

   const HanbleClick = () => {
 const nuevoTema= CambioTema.tema === "claro" ? "oscuro" : "claro";
 CambioTema.setTema(nuevoTema);
  }

  return (
    <div>
      <button onClick={HanbleClick}>Cambiar Tema  <strong> Claro/oscuro</strong> </button>
    </div>
  )
}

export default CambiarTema

import { useContext } from "react"
import TemaContexto from "./temacontext"


const ComponenteTema = () => {
   const ContextoTema = useContext(TemaContexto)
  return (
    <div>
      <p>esta usando el tema {ContextoTema.tema}</p>
    </div>
  )
}

export default ComponenteTema

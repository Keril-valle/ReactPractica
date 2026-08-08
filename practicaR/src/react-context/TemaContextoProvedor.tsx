import {  useState } from "react";
import TemaContexto from "./temacontext";

//en el proveedor se define el estado y la función para cambiar el estado y se define la logica del contexto que aciones realizará
//El children son los componentes que van a usar el contexto
const TemaContextoProvedor = ({ children }: any) => {

  const [tema, setTema] = useState("claro");// estado para el tema
return (
    <TemaContexto.Provider value={{ tema, setTema }}>  {/* aquí va el valor del contexto */}
      {/* los componentes hijos que consumen el contexto irían aquí */}

    {children}
    </TemaContexto.Provider>
    );
};

// exportamos el proveedor del contexto

export default TemaContextoProvedor;

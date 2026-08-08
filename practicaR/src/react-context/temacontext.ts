import React from "react";
// aqui se diranira que valores tendra el contexto
// creamos un contexto para el tema.
const TemaContexto = React.createContext({
    tema: "claro",// valor por defecto
    setTema: (tema: string) => { }// función para cambiar el tema
});

export default TemaContexto;
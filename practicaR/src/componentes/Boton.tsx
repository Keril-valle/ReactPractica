// Componente Boton simple.
// Recibe `texto` como prop y lo muestra dentro de un `<button>`.
// Para añadir comportamiento, pasar `onClick` desde el componente padre.

const Boton = ({ texto }: any) => {
  return (
    <button>
      {texto}
    </button>
  )
}

export default Boton

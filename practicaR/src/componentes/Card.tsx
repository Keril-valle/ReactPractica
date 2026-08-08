// Componente Card: muestra información simple recibida por props.
// Recomendación: en TypeScript, es mejor tipar los props en una interfaz
// en lugar de usar `any`. Aquí se mantiene la lógica original pero se
// añaden comentarios para entender cada parte.
import './Card.css'

// Props esperadas: `nombre` (string) y `edad` (number).
const Card = ({ nombre, edad }: any) => {
  return (
    console.log(nombre, edad),
    // Contenedor padre centra la carta en el layout.
    <div className='contenedor-padre'>
      {/* Contenedor principal de la carta con estilos definidos en Card.css */}
      <div className='contenedor'>
        {/* Título de la carta */}
        <h1 className='titulo'>Este es un Card</h1>

        {/* Texto descriptivo y uso de props para mostrar datos del padre */}
        <p className='parrafo'>esta es una carta generica</p>
        <p className='parrafo'>mi nombre es {nombre}</p>
        <p className='parrafo'>y tengo {edad} años</p>
      </div>
    </div>
  )
}

export default Card

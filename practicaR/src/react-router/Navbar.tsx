import { Link } from "@tanstack/react-router";
import Rutas from "./Rutas";



const Navbar = () => {
  return (
    <div>
        <Link to={Rutas.servicio}>servicios</Link>
        <br />
        <Link to={Rutas.galleria}>galleria</Link>
        <br />
        <Link to={Rutas.contacto}>contacto</Link>
        <br />
        <Link to={Rutas.about}>about</Link>
        <br />
        <Link to={Rutas.home}>home</Link>
        <br />
        <Link to={Rutas.FETCH}>fetch</Link>
        <br />
        <Link to={Rutas.CreateProduct}>create product</Link>
        <br />
        <Link to={Rutas.tableFetch}>table fetch</Link>
        <br />
        <Link to={Rutas.fetchBySKU}>fetch by SKU</Link>
        <br />
        <Link to={Rutas.compras}>product list</Link>
        <br />
        <Link to={Rutas.comprasList}>compra list</Link>
        <br />
    </div>
  );
};

export default Navbar;

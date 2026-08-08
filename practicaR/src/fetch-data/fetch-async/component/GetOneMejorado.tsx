import { useEffect, useState } from "react";
import { fetchProductById } from "../Product-Service";
type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};
const GetoneMejorado = () => {
  const [productData, setProductData] = useState<Product>({} as Product); //state para guardar los datos obtenidos de la API

  const [siguiente, setSiguiente] = useState(1);

  const Cambion = () => {
    setSiguiente(siguiente + 1);
  };
  useEffect(() => {
    // se usa el useEffect para hacer la peticion fetch al cargar el componente y solo una vez al inicio

    const fetchData = async () => {
      const product = await fetchProductById(siguiente);

      setProductData(product);
    };
    fetchData();
  }, [siguiente]); // ahora se vuelve a ejecutar cuando cambie `siguiente`

  return (
    <div>
      <h1>Fetch Data</h1>
      <h1>Products</h1>

      <div key={productData.id}>
        <h2>{productData.title}</h2>
        <p>{productData.description}</p>
        <p>Price: ${productData.price}</p>
        {/* <img src={productData.image} alt="" /> */}
      </div>
      <button onClick={Cambion}>Siguiente</button>
    </div>
  );
};

export default GetoneMejorado;

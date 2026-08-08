import { useEffect, useState } from "react";


// Definimos el tipo Product para tipar los datos que recibiremos de la API o en critiano las varaibles que queremos usar del api solo esas y no todas
type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

const GetFetch = () => {

const[productsData, setProductsData] = useState<Product[]>([]) //state para guardar los datos obtenidos de la API

useEffect(() => {// se usa el useEffect para hacer la peticion fetch al cargar el componente y solo una vez al inicio
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setProductsData(data));

},[]) //array de dependencias vacio para que solo se ejecute una vez al inicio


  return (
    <div>
        <h1>Products</h1>
      {productsData.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          {/* <img src={product.image} alt="" /> */}
        </div>
      ))}

      <h1>Fetch Data</h1>
    </div>
  )
}

export default GetFetch

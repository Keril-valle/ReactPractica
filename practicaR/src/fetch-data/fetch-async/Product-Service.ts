//aqui no ocupo html solo ts

import { apiClient } from "./api/apiConfig";
import type Product from "./api/Product";

//entoces aqui solo ira la url base y cualquier cambio se vera afectado en todos los archivos que lo importen
//const BASE_URL = "https://fakestoreapi.com/products";
const BASE_URL = "http://localhost:5034/api";


// esta es una mejora basica para evitar repetir la url en cada archivo
// export const fetchProductById = (productId: number) => {

//     return fetch(`${BASE_URL}/${productId}`);
// };

//esto include el .then para convertir la respuesta en json
// export const fetchProductById = (productId: number) => {

//     return fetch(`${BASE_URL}/${productId}`).then((response) => response.json());
// };

// async await JavaScript

export async function fetchProductById(productId: number) {
    const response = await fetch(`${BASE_URL}/products/${productId}`);
    const product = await response.json();
    return product;
}

//con axios
//usando Axios
export async function fetchProducts() {
    const {data} = await apiClient.get('/products');
    return data;
}

export async function fetchProductByIdAxios(productId: number) {
    const {data} = await apiClient.get(`/products/${productId}`);
    return data;
}
export async function fetchProductBySKUdAxios(sku: string) {
    const {data} = await apiClient.get(`/products/sku/${sku}`);
    return data;
}
export async function fetchProductDelete(productId: number) {
    const {data} = await apiClient.delete(`/products/${productId}`);
    return data;
}
//funcion para crear productos     parametro a crear: el tipo 
export async function fetchProductCreate(product: Product) {
    const {data} = await apiClient.post(`/products`, product);
    return data;         //la url del endpoint del backend para crear productos
}
export async function fetchProductPut( product: Product) {
    const {data} = await apiClient.put(`/products/${product.Id}`, product);
    return data;
}

//funcion para obtener la lista de productos
export async function fetchProductList() {
    const response = await fetch(BASE_URL);
    const products = await response.json();
    return products;
}



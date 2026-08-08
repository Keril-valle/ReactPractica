import { apiClient } from "./api/apiConfig";
import type { Compra } from "./api/Compra";


//GET Get Compras
export async function fetchCompras() {
    const {data} = await apiClient.get('/compras');
    return data;
}

//POST Create Compra
export async function createCompra(compra: Compra) {
    const {data} = await apiClient.post('/compras', compra);
    return data;
}

//hola vea que sirve

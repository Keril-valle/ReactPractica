export type CompraItem = {
    productId: number;
    cantidad: number;
    subTotal: number;
}

export type Compra = {
    clienteId: number;
    fecha: string;
    total: number;
    compraItems: CompraItem[];
}
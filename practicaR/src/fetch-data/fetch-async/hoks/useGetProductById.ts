import { useEffect, useState } from "react";

import {  fetchProductByIdAxios } from "../Product-Service";



export const useGetProductById = (productId: number) => {
 
    const [product, setProduct] = useState({} as any);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
            
            if(productId < 1) return;
    
            const fetchData = async () => {
                try {
                    setLoading(true);
                    const product = await fetchProductByIdAxios(productId);      
    
                    setProduct(product);
                } catch (error) {
                    //console.log('Error fetching product:', error);
                    setError("Se ha producido un error al obtener el producto.");
                } finally {
                    setLoading(false);
                }
            };
    
            fetchData();
    
        }, [productId]);

    return { product, error, loading };
}

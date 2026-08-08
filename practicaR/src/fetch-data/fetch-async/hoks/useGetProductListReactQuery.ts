
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../Product-Service";


export const useGetProductListReactQuery = () => {
 

   const { isPending, error, data } = useQuery({
        queryKey: ['products'],//nombre unico para identificar la consulta
        queryFn: () => fetchProducts(),//llama a la funcion que hace el fetch o la url
        //staleTime: 1000 * 60 * 5, // 5 minutes
    });

    return { isPending, error, data };
}

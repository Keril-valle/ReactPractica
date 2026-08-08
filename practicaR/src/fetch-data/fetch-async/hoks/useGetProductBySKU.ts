
import { useQuery } from "@tanstack/react-query";
import { fetchProductBySKUdAxios } from "../Product-Service";




export const useGetProductBySKU = (sku: string) => {
 

   const { isPending, error, data } = useQuery({
        queryKey: ['products', sku],//nombre unico para identificar la consulta y el id del producto
        queryFn: () => fetchProductBySKUdAxios(sku)//llama a la funcion que hace el fetch o la url
        //staleTime: 1000 * 60 * 5, // 5 minutes
        //el stale time es para definir cuanto tiempo los datos se guardaran en cache considolo frescos y no se vuelven a pedir
    });

    return { isPending, error, data };
}

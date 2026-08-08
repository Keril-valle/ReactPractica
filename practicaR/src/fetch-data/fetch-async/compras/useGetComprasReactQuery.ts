
import { useQuery } from "@tanstack/react-query";
import { fetchCompras } from "../compra-service";

export const useGetComprasReactQuery = () => {

    const { isPending, error, data } = useQuery({
        queryKey: ['compras'],
        queryFn: () => fetchCompras()
    });

    return { data, error, isPending };
}


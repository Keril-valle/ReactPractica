import { useMutation,  } from "@tanstack/react-query";
import {  fetchProductDelete } from "../Product-Service";

export const useDeleteProduct = (ProductoId: number) => {

   const DeleteMutation=useMutation({
        mutationKey: ['product', ProductoId],
        mutationFn: () => fetchProductDelete(ProductoId)
        
   });
    return DeleteMutation ;
}

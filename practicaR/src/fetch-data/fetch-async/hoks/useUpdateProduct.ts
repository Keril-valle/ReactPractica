import { useMutation } from "@tanstack/react-query";
import { fetchProductPut } from "../Product-Service";

export const useUpdateProduct = (productId :number) => {

   const UpdateMutation=useMutation({
        mutationKey: ['product', productId],
        mutationFn:  fetchProductPut,
        
   });
    return UpdateMutation ;
}
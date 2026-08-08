import { useMutation } from "@tanstack/react-query";
import { fetchProductCreate } from "../Product-Service";

export const useCreateProduct = () => {

   const CreateMutation=useMutation({
        mutationKey: ['product'],
        mutationFn:  fetchProductCreate
        
   });
    return CreateMutation ;
}
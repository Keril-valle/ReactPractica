import { useMutation } from "@tanstack/react-query";
import { createCompra } from "../compra-service";


export const useCreateCompra = () => {

    const createMutation = useMutation({
        mutationKey: ['compra'],
        mutationFn: createCompra,
    });

    return createMutation;
}
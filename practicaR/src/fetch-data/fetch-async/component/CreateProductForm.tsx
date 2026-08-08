import { useForm } from "@tanstack/react-form";
import { useCreateProduct } from "../hoks/useCreateProduct";

import { useState } from "react";
import { useUpdateProduct } from "../hoks/useUpdateProduct";
import type Product from "../api/Product";
import { useGetProductListReactQuery } from "../hoks/useGetProductListReactQuery";

const CreateProductForm = () => {
  const [selectedProductId, setSelectedProductId] = useState(0);
  const { data, error, isPending } = useGetProductListReactQuery(selectedProductId);

  const updateProductMutation = useUpdateProduct(selectedProductId);
  const createProductMutation = useCreateProduct();

  //inicializamos el formulario
  const form = useForm({
    //Los valores por defecto del formulario
    defaultValues: {
      Title: "",
      Description: "",
      Price: 0,
      CategoryId: 0,
      image: "",
    },
    onSubmit: async ({ value }: any) => {
      //Esto detecta cuando se envie el formulario al dar click en el boton de Guardar que es tipo submi
      if (selectedProductId > 0) {
        value.id = selectedProductId;
        updateProductMutation.mutate(value);
      } else {
        createProductMutation.mutate(value);
      }
    },
  });

  const handleSelectProduct = (e: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(e.target.value);
    setSelectedProductId(Number(e.target.value));
  };

  if (isPending) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h1>Create Product Form</h1>
      {/*se espera que el formulario sea manejado por el hook useForm*/}

      <select onChange={handleSelectProduct}>
        <option value="0">No product selected</option>
        {data?.map((product: Product) => (
          <option key={product.Id} value={product.Id}>
            {product.Title}
          </option>
        ))}
      </select>

      <form
        onSubmit={(e) => {
          // esto sirve para detectar cuando se envia el formulario
          e.preventDefault(); // esto evita que la pagina se recargue al enviar el formulario
          form.handleSubmit(); // esto maneja el envio del formulario
        }}
      >
        <div>
          <form.Field
            name="Title" //especifica el nombre del campo
            children={(field: any) => (
              <>
                <label htmlFor={field.name}>Title:</label>{" "}
                {/*etiqueta del campo*/}
                <input
                  id={field.name} //identificador unico del campo
                  name={field.name} //nombre del campo
                  value={field.state.value} //valor del campo
                  onChange={(e) => field.handleChange(e.target.value)} //evento que detecta el cambio en el campo
                />
              </>
            )}
          />
        </div>
        <div>
          <form.Field
            name="Price"
            children={(field) => (
              <>
                <label htmlFor={field.name}>Price:</label>
                <input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(+e.target.value)} //se le agrega el + para convertir el valor a numero porque el valor del input(e) es string por defecto
                />
              </>
            )}
          />
        </div>
        <div>
          <form.Field
            name="Description"
            children={(field) => (
              <>
                <label htmlFor={field.name}>Description:</label>
                <input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          />
        </div>
        <div>
          <form.Field
            name="CategoryId"
            children={(field) => (
              <>
                <label htmlFor={field.name}>Category:</label>
                <select
                  value={field.state.value}
                  name={field.name}
                  id={field.name}
                  onChange={(e) => field.handleChange(+e.target.value)}
                >
                  <option value="1">Cocina</option>
                  <option value="2">Sala</option>
                  <option value="3">Oficina</option>
                </select>
                {/* <input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(+e.target.value)}
                /> */}
              </>
            )}
          />
        </div>
        {/* <div>
          <form.Field
            name="Category"
            children={(field) => (
              <>
                <label htmlFor={field.name}>Category:</label>
                <input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          />
        </div> */}
        <div>
          <form.Field
            name="image"
            children={(field) => (
              <>
                <label htmlFor={field.name}>Image:</label>
                <input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          />
        </div>
        <button type="submit">Guardar</button>,
        {/*boton para enviar el formulario*/}
      </form>
    </div>
  );
};

export default CreateProductForm;

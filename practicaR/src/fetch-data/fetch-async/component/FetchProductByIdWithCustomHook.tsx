import { useRef, useState } from 'react'

import { useGetProductById } from '../hoks/useGetProductById';



const FetchProductByIdWithCustomHook = () => {

    const [productId, setProductId] = useState<number>(1);
    const { product, error, loading } = useGetProductById(productId);

    const inputRef = useRef<HTMLInputElement>(null);

    const handleNext = () => {
        setProductId((current) => current + 1);
    }

    const handleSearch = () => {
        //implement search logic here
        console.log('Searching for product id:', productId);
        if (inputRef.current !== null) {
           const txtProductId = inputRef.current.value;
            setProductId(Number(txtProductId));
        }
    }

    if (loading) {
        return <div>Loading data...</div>
    }

    if (error != null) {
        return <div>{ error } </div>
    }

    return (
        <div>

        <label htmlFor= "" > Search </label>
        < input onChange = { handleSearch } ref = { inputRef } type = "text" />

            <div key={ product.id }>
                <h4>{ product.title } </h4>
                < p > Price: ${ product.price } </p>
                    < img width = { 50} height = { 50} src = { product.image } alt = "" />
                        <hr />
                        </div>

                        < button onClick = { handleNext } > Next </button>

                            </div>
  )
}

export default FetchProductByIdWithCustomHook
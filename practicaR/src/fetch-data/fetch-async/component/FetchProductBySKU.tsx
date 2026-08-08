import {  useRef, useState } from 'react'
import { useGetProductBySKU } from '../hoks/useGetProductBySKU'



const FetchProductBySKU = () => {

    const [sku, setSku] = useState<string>('');
    const {data} = useGetProductBySKU(sku);
    
    const inputRef = useRef(null);


    const handleSearch = () => {
        //implement search logic here
        console.log('Searching for sku:', sku);
        const txtSku = inputRef.current.value;

        setSku(txtSku);
    }

  // if(isPending) {
  //   return <div>Loading data...</div>
  // }

  // if(error != null) {
  //   return <div>{error}</div>
  // }

  return (
    <div>

            <label htmlFor="">Search</label>
            <input  ref={inputRef} type="text" />          

            <div key={data?.id}>
                <h4>{data?.title} ({data?.sku})</h4>
                <p>Price: ${data?.price}</p>
                <img width={50} height={50} src={data?.image} alt="" />
                <hr />
            </div>

            <button onClick={handleSearch}>Search</button>
    </div>
  )
}

export default FetchProductBySKU
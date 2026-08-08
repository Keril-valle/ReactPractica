
import { useGetProductListReactQuery } from '../hoks/useGetProductListReactQuery';

const FetchProductListReactQuery = () => {

    const {data, error, isPending} = useGetProductListReactQuery();
    if (isPending) {
        return <div>Loading data...</div>
    }

    if (error != null) {
        return <div>{ error } </div>
    }
    return (
     <div>
        <h1>Products</h1>
      {data.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          {/* <img src={product.image} alt="" /> */}
        </div>
      ))}

      <h1>Fetch Data</h1>
    </div>
    )
}

export default FetchProductListReactQuery
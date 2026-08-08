
import FetchProductByIdWithCustomHook from "../../fetch-data/fetch-async/component/FetchProductByIdWithCustomHook"
import FetchProductListReactQuery from "../../fetch-data/fetch-async/component/FetchProductListReactQuery"



const FetchPagina = () => {
  return (
    <div>
      
      <FetchProductListReactQuery />
      <FetchProductByIdWithCustomHook />
    </div>
  )
}

export default FetchPagina

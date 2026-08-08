import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import GlobalLayout from "./paginas/GlobalLayout";
import Rutas from "./Rutas";
import About from "./paginas/About";
import Home from "./paginas/Home";
import FetchPagina from "./paginas/FetchPagina";
import CreateProducPage from "./paginas/CreateProducPage";
import ProductTable from "../fetch-data/fetch-async/component/ProductTable";
import FetchProductBySKU from "../fetch-data/fetch-async/component/FetchProductBySKU";
import ProductListPage from "../compra-ui/pages/ProductListPage";
import ComprasListPage from "../compra-ui/pages/ComprasListPage";

export const ReactRouter = createRootRoute({ component: GlobalLayout });

const RutaRaiz = ReactRouter.addChildren([
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.home,
        component: () => <Home/>,
    }),
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.about,
        component: () => <About/>,
    }),
createRoute({
    getParentRoute: () => ReactRouter,
    path: Rutas.FETCH,
    component: () => <FetchPagina/>,
}),
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.CreateProduct,
        component: () => <CreateProducPage/>,
    }),
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.tableFetch,
        component: () => <ProductTable/>,
    }),
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.fetchBySKU,
        component: () => <FetchProductBySKU/>,
    }),
    
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.compras,
        component: () => <ProductListPage/>,
    }),
    createRoute({
        getParentRoute: () => ReactRouter,
        path: Rutas.comprasList,
        component: () => <ComprasListPage/>,
    }),
]);

export const router = createRouter({
    routeTree: RutaRaiz
 });
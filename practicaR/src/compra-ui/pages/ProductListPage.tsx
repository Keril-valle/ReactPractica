import { useState } from 'react';
import { useGetProductListReactQuery } from '../../fetch-data/fetch-async/hoks/useGetProductListReactQuery';
import ProductCard from '../components/ProductCard';
import ShoppingCart from '../components/ShoppingCart';
import type { CompraItem } from '../../fetch-data/fetch-async/api/Compra';

type Product = {
    id?: number;
    title: string;
    price: number;
    description: string;
    categoryId: number;
    image: string;
    sku: string;
};

const ProductListPage = () => {
  const { data, error, isPending } = useGetProductListReactQuery('');
  const [compraItems, setCompraItems] = useState<CompraItem[]>([]);

  const handleAddToCart = (productId: number) => {
    if (!data) return;

    const product = data.find((p: Product) => p.id === productId);
    if (!product || !product.id) {
      console.error('Producto no encontrado');
      return;
    }

    const cantidad = 1;
    const subTotal = product.price * cantidad;

    setCompraItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.productId === productId);
      
      if (existingItem) {
        // Si el producto ya existe, incrementar cantidad y actualizar subTotal
        return prevItems.map((item) =>
          item.productId === productId
            ? {
                ...item,
                cantidad: item.cantidad + cantidad,
                subTotal: (item.cantidad + cantidad) * product.price,
              }
            : item
        );
      } else {
        // Si es un producto nuevo, agregarlo al carrito
        return [
          ...prevItems,
          {
            productId: productId,
            cantidad: cantidad,
            subTotal: subTotal,
          },
        ];
      }
    });

    console.log(compraItems);
  };

  const handleCompraSuccess = () => {
    setCompraItems([]);
  };

  if (isPending) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <p>Error al cargar los productos: {error.message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Lista de Productos</h1>
        <p>No hay productos disponibles.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px', alignItems: 'start' }}>
        <div>
          <h1 style={{ marginBottom: '24px' }}>Lista de Productos</h1>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px',
          }}>
            {data.map((product: Product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
        <div style={{ position: 'sticky', top: '20px' }}>
          <ShoppingCart 
            compraItems={compraItems} 
            products={data || []} 
            onCompraSuccess={handleCompraSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;


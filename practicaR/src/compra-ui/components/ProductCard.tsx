import React from 'react';

type Product = {
    id?: number;
    title: string;
    price: number;
    description: string;
    categoryId: number;
    image: string;
    sku: string;
};

type ProductCardProps = {
    product: Product;
    onAddToCart: (productId: number) => void;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    const handleAddToCart = () => {
        if (!product.id) {
            console.error('El producto no tiene un ID válido');
            return;
        }
        onAddToCart(product.id);
    };

    return (
        <div style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        }}
        >
            <img 
                src={product.image} 
                alt={product.title}
                style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                }}
            />
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>
                {product.title}
            </h3>
            <p style={{ 
                margin: 0, 
                fontSize: '20px', 
                fontWeight: 'bold', 
                color: '#1976d2' 
            }}>
                ${product.price.toFixed(2)}
            </p>
            <button
                onClick={handleAddToCart}
                style={{
                    padding: '10px 16px',
                    backgroundColor: '#1976d2',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500',
                    transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1565c0';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1976d2';
                }}
            >
                Agregar a Carrito
            </button>
        </div>
    );
};

export default ProductCard;


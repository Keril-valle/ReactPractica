import React from 'react';
import type { CompraItem, Compra } from '../../fetch-data/fetch-async/api/Compra';
import { useCreateCompra } from '../../fetch-data/fetch-async/compras/useCreateCompra';

type Product = {
    id?: number;
    title: string;
    price: number;
    description: string;
    categoryId: number;
    image: string;
    sku: string;
};

type ShoppingCartProps = {
    compraItems: CompraItem[];
    products: Product[];
    onCompraSuccess?: () => void;
};

const ShoppingCart: React.FC<ShoppingCartProps> = ({ compraItems, products, onCompraSuccess }) => {
    const createCompraMutation = useCreateCompra();
    if (compraItems.length === 0) {
        return (
            <div style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '20px',
                backgroundColor: '#fff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}>
                <h2 style={{ margin: '0 0 16px 0', fontSize: '24px' }}>Carrito de Compras</h2>
                <p style={{ color: '#666', margin: 0 }}>Tu carrito está vacío</p>
            </div>
        );
    }

    const getProductById = (productId: number): Product | undefined => {
        return products.find((p) => p.id === productId);
    };

    const total = compraItems.reduce((sum, item) => sum + item.subTotal, 0);

    const handleBuy = () => {
        if (compraItems.length === 0) return;

        const fechaActual = new Date().toISOString().split('T')[0]; // Formato YYYY-MM-DD
        
        const compra: Compra = {
            clienteId: 1, // Por defecto, se puede hacer configurable después
            fecha: fechaActual,
            total: total,
            compraItems: compraItems,
        };

        createCompraMutation.mutate(compra, {
            onSuccess: () => {
                console.log('Compra realizada exitosamente');
                if (onCompraSuccess) {
                    onCompraSuccess();
                }
            },
            onError: (error) => {
                console.error('Error al realizar la compra:', error);
            },
        });
    };

    return (
        <div style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '20px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '24px' }}>Carrito de Compras</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {compraItems.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;

                    return (
                        <div
                            key={item.productId}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '12px',
                                border: '1px solid #f0f0f0',
                                borderRadius: '6px',
                                backgroundColor: '#fafafa',
                            }}
                        >
                            <img
                                src={product.image}
                                alt={product.title}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    objectFit: 'cover',
                                    borderRadius: '4px',
                                }}
                            />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                                    {product.title}
                                </h3>
                                <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                                    ${product.price.toFixed(2)} c/u
                                </p>
                            </div>
                            <div style={{ textAlign: 'right', minWidth: '100px' }}>
                                <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#666' }}>
                                    Cantidad: {item.cantidad}
                                </p>
                                <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#1976d2' }}>
                                    ${item.subTotal.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{
                marginTop: '20px',
                paddingTop: '20px',
                borderTop: '2px solid #e0e0e0',
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                }}>
                    <span style={{ fontSize: '20px', fontWeight: '600' }}>Total:</span>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>
                        ${total.toFixed(2)}
                    </span>
                </div>
                
                {createCompraMutation.isError && (
                    <div style={{
                        padding: '12px',
                        marginBottom: '12px',
                        backgroundColor: '#ffebee',
                        color: '#c62828',
                        borderRadius: '4px',
                        fontSize: '14px',
                    }}>
                        Error al realizar la compra. Por favor, intenta nuevamente.
                    </div>
                )}

                {createCompraMutation.isSuccess && (
                    <div style={{
                        padding: '12px',
                        marginBottom: '12px',
                        backgroundColor: '#e8f5e9',
                        color: '#2e7d32',
                        borderRadius: '4px',
                        fontSize: '14px',
                    }}>
                        ¡Compra realizada exitosamente!
                    </div>
                )}

                <button
                    onClick={handleBuy}
                    disabled={createCompraMutation.isPending}
                    style={{
                        width: '100%',
                        padding: '12px 24px',
                        backgroundColor: createCompraMutation.isPending ? '#ccc' : '#4caf50',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: createCompraMutation.isPending ? 'not-allowed' : 'pointer',
                        transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                        if (!createCompraMutation.isPending) {
                            e.currentTarget.style.backgroundColor = '#45a049';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (!createCompraMutation.isPending) {
                            e.currentTarget.style.backgroundColor = '#4caf50';
                        }
                    }}
                >
                    {createCompraMutation.isPending ? 'Procesando...' : 'Comprar'}
                </button>
            </div>
        </div>
    );
};

export default ShoppingCart;


import React from 'react';
import type { Compra } from '../../fetch-data/fetch-async/api/Compra';


type CompraCardProps = {
    compra: Compra & { id?: number };
};

const CompraCard: React.FC<CompraCardProps> = ({ compra }) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '20px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                <div>
                    {compra.id && (
                        <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#666' }}>
                            Compra #{compra.id}
                        </p>
                    )}
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#666' }}>
                        Cliente ID: {compra.clienteId}
                    </p>
                    <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                        Fecha: {formatDate(compra.fecha)}
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>
                        ${compra.total.toFixed(2)}
                    </p>
                </div>
            </div>

            <div style={{
                borderTop: '1px solid #f0f0f0',
                paddingTop: '16px',
            }}>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600' }}>
                    Items ({compra.compraItems.length}):
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {compra.compraItems.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '8px 12px',
                                backgroundColor: '#fafafa',
                                borderRadius: '4px',
                            }}
                        >
                            <div>
                                <p style={{ margin: '0 0 2px 0', fontSize: '14px', fontWeight: '500' }}>
                                    Producto ID: {item.productId}
                                </p>
                                <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                                    Cantidad: {item.cantidad}
                                </p>
                            </div>
                            <p style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#1976d2' }}>
                                ${item.subTotal.toFixed(2)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CompraCard;


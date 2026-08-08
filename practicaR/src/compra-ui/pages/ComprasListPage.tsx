
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import type { Compra } from '../../fetch-data/fetch-async/api/Compra';
import { useGetComprasReactQuery } from '../../fetch-data/fetch-async/compras/useGetComprasReactQuery';

type CompraWithId = Compra & { id?: number };

const columnHelper = createColumnHelper<CompraWithId>();

const columns = [
  columnHelper.accessor('id', {
    header: () => 'ID',
    cell: (info) => info.getValue() ?? '-',
  }),
  columnHelper.accessor('clienteId', {
    header: () => 'Cliente ID',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('fecha', {
    header: () => 'Fecha',
    cell: (info) => {
      const date = new Date(info.getValue());
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    },
  }),
  columnHelper.accessor('total', {
    header: () => 'Total',
    cell: (info) => `$${info.getValue().toFixed(2)}`,
  }),
  columnHelper.accessor('compraItems', {
    header: () => 'Items',
    cell: (info) => {
      const items = info.getValue();
      return `${items?.length} item(s)`;
    },
  }),
];

const ComprasListPage = () => {
  const { data, error, isPending } = useGetComprasReactQuery();

  const table = useReactTable({
    data: data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isPending) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Cargando compras...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <p>Error al cargar las compras: {error.message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Compras Realizadas</h1>
        <p>No hay compras disponibles.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Compras Realizadas</h1>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e0e0e0' }}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      borderBottom: '2px solid #e0e0e0',
                      fontWeight: '600',
                    }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                style={{
                  borderBottom: '1px solid #f0f0f0',
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      padding: '12px',
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComprasListPage;


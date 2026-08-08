
import { useState } from 'react';

import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import type Product from '../api/Product';
import { useGetProductListReactQuery } from '../hoks/useGetProductListReactQuery';



const columnHelper = createColumnHelper<Product>()

const columns = [//para que el row funcione tiene que llamarse igual ala repuesta de la api
  columnHelper.accessor((row) => row.id, {
    id: 'id',
    header: () => 'ID',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor((row) => row.title, {
    id: 'title',
    cell: (info) => <i>{info.getValue()}</i>,
    header: () => <span>Title</span>
  }),
  columnHelper.accessor((row) => (row as any).sku, {
    id: 'sku',
    header: () => <span>SKU</span>,
  }),
  columnHelper.accessor((row) => row.price, {
    id: 'price',
    header: () => 'Price',
    cell: (info) => info.renderValue()
  }),
  columnHelper.accessor((row) => row.description, {
    id: 'description',
    header: () => <span>Description</span>,
  }),
  columnHelper.accessor((row) => (row as any).categoryId, {
    id: 'categoryId',
    header: 'Category',
  }),
  columnHelper.accessor((row) => row.image, {
    id: 'image',
    header: 'Image',
    cell: (info) => <img width={50} height={50} src={info.getValue()} alt="" />
  }),
]

const ProductTable = () => {

  const [paramTitle, setParamTitle] = useState('');
  const {data, error, isPending} = useGetProductListReactQuery(paramTitle);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const handleSearch = (event: any) => {
    const title = event.target.value;
    setParamTitle(title);
  };



  if(error != null) {
    return <div>{error}</div>
  }

  return  (
    <div className="p-2" style={{height: '90px'}}>
      <input value={paramTitle} type="text" placeholder='Search' onChange={handleSearch} />
      {
        !isPending &&
        <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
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
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        </table>
      }
    </div>
  )
}

export default ProductTable
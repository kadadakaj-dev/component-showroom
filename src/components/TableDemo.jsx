import { Table, Column, Cell } from '@blueprintjs/table';
import { Tooltip, Position } from '@blueprintjs/core';

function TableDemo() {
  const renderCell = (rowIndex, columnName) => (
    <Cell>{`${columnName} ${rowIndex}`}</Cell>
  );

  return (
    <div style={{ padding: '0.5rem', height: '240px' }}>
      <Tooltip content="Virtualizovaná tabuľka optimalizovaná pre veľké dáta" position={Position.TOP}>
        <div style={{ height: '100%' }}>
          <Table numRows={5} enableRowHeader>
            <Column name="Stĺpec A" cellRenderer={(row) => renderCell(row, 'A')} />
            <Column name="Stĺpec B" cellRenderer={(row) => renderCell(row, 'B')} />
            <Column name="Stĺpec C" cellRenderer={(row) => renderCell(row, 'C')} />
          </Table>
        </div>
      </Tooltip>
    </div>
  );
}

export default TableDemo;
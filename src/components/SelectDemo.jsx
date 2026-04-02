import { useState } from 'react';
import { Button, MenuItem, Tooltip, Position } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';

const FRUITS = ['Apple', 'Banana', 'Cherry', 'Date', 'Grape', 'Lime'];

function renderFruitItem(item, { handleClick, modifiers }) {
  if (!modifiers.matchesPredicate) return null;
  return (
    <MenuItem
      key={item}
      text={item}
      active={modifiers.active}
      onClick={handleClick}
    />
  );
}

function SelectDemo() {
  const [selected, setSelected] = useState(FRUITS[0]);

  return (
    <div style={{ padding: '0.5rem' }}>
      <Tooltip content="Komponent pre výber s automatickým filtrovaním" position={Position.TOP}>
        <Select
          items={FRUITS}
          itemRenderer={renderFruitItem}
          filterable
          onItemSelect={(item) => setSelected(item)}
        >
          <Button text={selected} rightIcon="caret-down" minimal />
        </Select>
      </Tooltip>
    </div>
  );
}

export default SelectDemo;
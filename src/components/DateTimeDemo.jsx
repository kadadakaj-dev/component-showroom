import { useState } from 'react';
import { DatePicker, TimePicker } from '@blueprintjs/datetime';
import { Tooltip, Position } from '@blueprintjs/core';

function DateTimeDemo() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', padding: '0.5rem', justifyContent: 'center' }}>
      <Tooltip content="Kalendár pre výber dňa" position={Position.TOP}>
        <div style={{ background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px' }}>
          <DatePicker
            value={selectedDate}
            onChange={(d) => setSelectedDate(d || new Date())}
            highlightCurrentDay
          />
        </div>
      </Tooltip>
      <Tooltip content="Presný výber času" position={Position.TOP}>
        <div style={{ background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
          <TimePicker
            value={selectedDate}
            onChange={(hms) => {
              const date = new Date(selectedDate);
              date.setHours(hms.getHours());
              date.setMinutes(hms.getMinutes());
              setSelectedDate(date);
            }}
            precision="minute"
            showArrowButtons
          />
        </div>
      </Tooltip>
    </div>
  );
}

export default DateTimeDemo;
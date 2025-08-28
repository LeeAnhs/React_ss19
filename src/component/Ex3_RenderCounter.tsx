import React, { useState, useRef, useEffect } from 'react';

function RenderCounter() {
  const [value, setValue] = useState('');
  const renderCount = useRef(0);
  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div>
      <input type="text" value={value} onChange={e => setValue(e.target.value)} placeholder="Nhập giá trị" />
      <p>Số lần render: {renderCount.current}</p>
    </div>
  );
}

export default RenderCounter;
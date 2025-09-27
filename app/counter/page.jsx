'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0); // count is initially 0

  return (
    <div style={{ padding: '20px' }}>
      <h2>Simple Counter</h2>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>Reset</button>
    </div>
  );
}

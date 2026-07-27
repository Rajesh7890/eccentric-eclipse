import React, { useState } from 'react';

export default function BuyButton(): React.JSX.Element {
  // TypeScript infers cartCount as a number, but we can explicitly type it
  const [cartCount, setCartCount] = useState<number>(0);

  return (
    <div style={{ padding: '20px', border: '2px dashed #bc13fe', borderRadius: '12px', background: 'rgba(188,19,254,0.05)' }}>
      <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>🛒 Interactive Cart Island (React + TSX)</p>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button
          onClick={() => setCartCount((c: number) => Math.max(0, c - 1))}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          -
        </button>
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{cartCount} Items</span>
        <button
          onClick={() => setCartCount((c: number) => c + 1)}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          +
        </button>
      </div>
      {cartCount > 0 && (
        <p style={{ marginTop: '10px', color: '#10b981', fontWeight: '600' }}>Ready to checkout!</p>
      )}
    </div>
  );
}

import React, { useEffect, useState } from 'react';

const boxStyle: React.CSSProperties = {
  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
  margin: '40px auto', padding: 24, border: '1.5px dashed #888', borderRadius: 12, maxWidth: 320, background: '#fff',
};
const keyStyle: React.CSSProperties = {
  fontSize: 40, fontWeight: 700, letterSpacing: 2, padding: '16px 32px', border: '2px dotted #333', borderRadius: 10, marginTop: 16, background: '#fafafa',
};

export default function Ex6_KeyTracker() {
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => setKey(e.key.toUpperCase());
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div style={boxStyle}>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>
        <span role="img" aria-label="keyboard">⌨️</span> Phím bạn vừa nhấn:
      </div>
      <div style={keyStyle}>
        {key ? `[ ${key} ]` : <span style={{ color: '#aaa', fontSize: 22 }}>(Chưa có)</span>}
      </div>
    </div>
  );
}

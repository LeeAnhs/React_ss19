import React, { useRef } from 'react';

const fakeContent = (
  <div style={{ background: '#f3f3f3', padding: 32, minHeight: 400 }}>
    <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
    <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
    <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
  </div>
);

export default function Ex7_ScrollToSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px #0001' }}>
      <div style={{ background: '#0984e3', color: '#fff', borderRadius: '10px 10px 0 0', padding: 32, textAlign: 'center' }}>
        <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>
          <span role="img" aria-label="compass">🧭</span> Cuộn tới nội dung
        </div>
        <button onClick={handleScroll} style={{ fontSize: 16, padding: '10px 22px', borderRadius: 8, border: 'none', background: '#fff', color: '#0984e3', fontWeight: 600, cursor: 'pointer', boxShadow: '0 1px 4px #0002' }}>
          Đi tới phần nội dung
        </button>
      </div>
      {fakeContent}
      <div ref={sectionRef} style={{ background: '#f1f2f6', padding: 40, textAlign: 'center', borderTop: '2px solid #eee', fontSize: 22, fontWeight: 600 }}>
         DONE
      </div>
    </div>
  );
}

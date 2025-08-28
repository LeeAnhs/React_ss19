import React, { useReducer, useState } from 'react';

type State = { status: 'idle' | 'loading' | 'success' | 'error'; error?: string };
type Action = { type: 'LOGIN' } | { type: 'SUCCESS' } | { type: 'ERROR'; error: string } | { type: 'RESET' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOGIN': return { status: 'loading' };
    case 'SUCCESS': return { status: 'success' };
    case 'ERROR': return { status: 'error', error: action.error };
    case 'RESET': return { status: 'idle' };
    default: return state;
  }
}

export default function Ex8_LoginForm() {
  const [state, dispatch] = useReducer(reducer, { status: 'idle' });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'LOGIN' });
    setTimeout(() => {
      if (username === 'admin' && password === '123') {
        dispatch({ type: 'SUCCESS' });
      } else {
        dispatch({ type: 'ERROR', error: 'Sai tên hoặc mật khẩu!' });
      }
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 340, margin: '40px auto', background: '#fff', border: '1px solid #222', borderRadius: 8, padding: 32, boxShadow: '0 2px 12px #0001' }}>
      <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 22, marginBottom: 24 }}>
        <span role="img" aria-label="login">👤</span> Đăng nhập
      </div>
      <label style={{ fontWeight: 600 }}>Tên người dùng</label>
      <input
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Nhập tên..."
        style={{ width: '100%', margin: '8px 0 18px 0', padding: 10, borderRadius: 6, border: '1.5px solid #444', fontSize: 15 }}
        disabled={state.status === 'loading'}
      />
      <label style={{ fontWeight: 600 }}>Mật khẩu</label>
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Nhập mật khẩu..."
        style={{ width: '100%', margin: '8px 0 18px 0', padding: 10, borderRadius: 6, border: '1.5px solid #444', fontSize: 15 }}
        disabled={state.status === 'loading'}
      />
      <button
        type="submit"
        style={{ width: '100%', background: '#0984e3', color: '#fff', fontWeight: 700, fontSize: 17, border: 'none', borderRadius: 7, padding: '12px 0', margin: '10px 0 18px 0', cursor: 'pointer' }}
        disabled={state.status === 'loading'}
      >
        Đăng nhập
      </button>
      {state.status === 'loading' && <div style={{ color: '#888', textAlign: 'center' }}>⏳ Đang đăng nhập...</div>}
      {state.status === 'success' && <div style={{ color: 'green', textAlign: 'center', fontWeight: 600 }}>✅ Đăng nhập thành công!</div>}
      {state.status === 'error' && <div style={{ color: 'red', textAlign: 'center', fontWeight: 600 }}>❌ {state.error}</div>}
      {(state.status === 'success' || state.status === 'error') && (
        <button type="button" onClick={() => dispatch({ type: 'RESET' })} style={{ marginTop: 10, width: '100%', border: 'none', background: '#eee', borderRadius: 6, padding: 8, cursor: 'pointer' }}>
          Thử lại
        </button>
      )}
    </form>
  );
}

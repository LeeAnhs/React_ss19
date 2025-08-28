import React, { useState, useEffect } from 'react';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    if (!name.trim()) {
      setNameError('Trường này là bắt buộc');
    } else {
      setNameError('');
    }
  }, [name]);

  useEffect(() => {
    if (!email.trim()) {
      setEmailError('Trường này là bắt buộc');
    } else if (!validateEmail(email)) {
      setEmailError('Email không hợp lệ');
    } else {
      setEmailError('');
    }
  }, [email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    if (!name.trim()) {
      setNameError('Trường này là bắt buộc');
      valid = false;
    }
    if (!email.trim()) {
      setEmailError('Trường này là bắt buộc');
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Email không hợp lệ');
      valid = false;
    }
    if (valid) {
      alert('Gửi thành công!');
      setName('');
      setEmail('');
    }
  };

  const isValid = !nameError && !emailError && name && email;

  return (
    <form onSubmit={handleSubmit}  style={{maxWidth: 300,margin: '40px',boxShadow: '0 0 4px #888',padding: 32,borderRadius: 8,background: '#fff',
      }}>
      <div >
        <label>
          <b>Họ tên</b> 
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập họ tên..." style={{display: 'block',marginTop: 6,borderRadius: 5,border: '2px solid #222',background: '#222',color: '#fff',
            }}
          />
        </label>
        {nameError && (
          <div >
            <span role="img" aria-label="warning">⚠️</span> {nameError}
          </div>
        )}
      </div>
      <div>
        <label>
          <b>Email</b>
          <input
            type="text"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            style={{display: 'block',marginTop: 6,borderRadius: 5,border: '2px solid #222',background: '#222',color: '#fff'}}
          />
        </label>
        {emailError && (
          <div>
            <span role="img" aria-label="warning">⚠️</span> {emailError}
          </div>
        )}
      </div>
      <button
        type="submit"
        disabled={!isValid}
         style={{
          width:'100px',
          padding: '12px 0',
          borderRadius: 5,
          border: 'none',
          background:'#188fff',
          color: '#fff',
        }}
      >
        Gửi
      </button>
    </form>
  );
}

export default RegisterForm;
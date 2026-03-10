import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import LogoMark from '../components/LogoMark';
import api from '../services/api';

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '' });
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/api/register', form);
      setMessage('Registration successful. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1200);
    } catch {
      setMessage('Registration failed. Please check your details.');
    }
  };

  return (
    <section className="auth-card">
      <div className="auth-header">
        <LogoMark />
        <h2>Create Account</h2>
      </div>

      {message && <p>{message}</p>}

      <form onSubmit={submit} className="auth-form">
        <label>Full Name</label>
        <div className="input-with-icon"><Icon name="user" /><input placeholder="Your full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></div>

        <label>Email</label>
        <div className="input-with-icon"><Icon name="mail" /><input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>

        <label>Phone</label>
        <div className="input-with-icon"><Icon name="phone" /><input placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>

        <label>Password</label>
        <div className="input-with-icon"><Icon name="lock" /><input type="password" placeholder="Create password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>

        <button className="btn login-btn" type="submit">Register</button>
      </form>

      <p className="auth-link">Already registered? <Link to="/login">Sign in</Link></p>
    </section>
  );
}

export default RegisterPage;
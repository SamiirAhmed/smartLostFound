import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import LogoMark from '../components/LogoMark';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [registerMsg, setRegisterMsg] = useState('');
  const [registerForm, setRegisterForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
  });

  const submitLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard', { replace: true });
    } catch {
      setError('Invalid email or password.');
    }
  };

  const submitRegister = async (e) => {
    e.preventDefault();
    setRegisterMsg('');

    if (registerForm.password !== registerForm.confirm_password) {
      setRegisterMsg('Passwords do not match.');
      return;
    }

    try {
      await register({
        full_name: registerForm.full_name,
        email: registerForm.email,
        phone: registerForm.phone,
        password: registerForm.password,
      });
      setRegisterMsg('Account created. You can login now.');
      setTimeout(() => {
        setModalOpen(false);
        setRegisterForm({
          full_name: '',
          email: '',
          phone: '',
          password: '',
          confirm_password: '',
        });
      }, 700);
    } catch {
      setRegisterMsg('Registration failed. Please check your data.');
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-card">
        <div className="auth-header">
          <LogoMark />
          <h2>Smart Lost & Found System</h2>
          <p>Login to continue</p>
        </div>

        {error && <p className="error">{error}</p>}

        <form onSubmit={submitLogin} className="auth-form">
          <label>Email</label>
          <div className="input-with-icon">
            <Icon name="mail" />
            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <label>Password</label>
          <div className="input-with-icon">
            <Icon name="lock" />
            <input
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button className="btn login-btn" type="submit">Login</button>
        </form>

        <p className="auth-link">
          No account?{' '}
          <button type="button" className="inline-link" onClick={() => setModalOpen(true)}>
            Register
          </button>
        </p>
      </section>

      <div className={`modal-backdrop ${modalOpen ? 'open' : ''}`} onClick={() => setModalOpen(false)}>
        <section className={`register-modal ${modalOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setModalOpen(false)}>x</button>
          <h3>Create Account</h3>
          <p>Fill details to create your account.</p>
          {registerMsg && <p className={registerMsg.includes('created') ? 'success' : 'error'}>{registerMsg}</p>}

          <form onSubmit={submitRegister} className="auth-form">
            <label>Full Name</label>
            <input value={registerForm.full_name} onChange={(e) => setRegisterForm({ ...registerForm, full_name: e.target.value })} placeholder="Full Name" />

            <label>Email</label>
            <input type="email" value={registerForm.email} onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} placeholder="Email" />

            <label>Phone</label>
            <input value={registerForm.phone} onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })} placeholder="Phone" />

            <label>Password</label>
            <input type="password" value={registerForm.password} onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} placeholder="Password" />

            <label>Confirm Password</label>
            <input type="password" value={registerForm.confirm_password} onChange={(e) => setRegisterForm({ ...registerForm, confirm_password: e.target.value })} placeholder="Confirm Password" />

            <button className="btn" type="submit">Register</button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;
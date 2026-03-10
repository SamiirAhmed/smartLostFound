import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LogoMark from './LogoMark';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className="landing-nav">
      <Link to="/">
        <LogoMark />
      </Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/search">Find Items</Link>
        {user ? (
          <button className="btn" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="btn btn-secondary" to="/register">Get Started</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

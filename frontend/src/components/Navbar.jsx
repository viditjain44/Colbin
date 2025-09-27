import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to={isAuthenticated() ? '/profile' : '/'}>
          <h1>Colbin Recruitment</h1>
        </Link>
        
        <nav>
          {isAuthenticated() ? (
            <>
              <span>Welcome, {user?.first_name}!</span>
              <Link to="/profile">Profile</Link>
              <button 
                onClick={handleLogout}
                className="btn btn-secondary"
                style={{ background: 'transparent', border: '1px solid white' }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </nav>
  );
};

export default Navbar;
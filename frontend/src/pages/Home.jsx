import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#333' }}>
          Welcome to Colbin Recruitment Platform
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
          Join our AI-powered technical recruitment platform and discover amazing opportunities 
          in the tech industry. Connect with top companies and showcase your skills.
        </p>
        
        {!isAuthenticated() ? (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/register" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Sign In
            </Link>
          </div>
        ) : (
          <Link to="/profile" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            View My Profile
          </Link>
        )}
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '2rem', marginTop: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              backgroundColor: '#007bff', 
              color: 'white', 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '1.5rem'
            }}>
              👤
            </div>
            <h3>Create Your Profile</h3>
            <p>Build a comprehensive profile showcasing your skills, experience, and background to stand out to employers.</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              backgroundColor: '#007bff', 
              color: 'white', 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '1.5rem'
            }}>
              🔍
            </div>
            <h3>AI-Powered Matching</h3>
            <p>Our intelligent system matches your skills and preferences with the best job opportunities in the market.</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              backgroundColor: '#007bff', 
              color: 'white', 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '1.5rem'
            }}>
              💼
            </div>
            <h3>Connect with Employers</h3>
            <p>Get directly connected with hiring managers and companies looking for talented professionals like you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
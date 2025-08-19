import React, { useState, useEffect } from 'react';
import Button from '../../components/button';
import { FaGoogle, FaLinkedin, FaGithub } from 'react-icons/fa';

// Animated bubbles background
const BubbleBackground = () => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const colors = ['#a855f7', '#06b6d4'];
    const arr = Array.from({ length: 16 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 60 + Math.random() * 40,
      color: colors[i % colors.length],
      dx: (Math.random() - 0.5) * 0.7,
      dy: (Math.random() - 0.5) * 0.7,
    }));
    setBubbles(arr);
  }, []);

  useEffect(() => {
    let animationId;
    const animate = () => {
      setBubbles((prev) => prev.map(b => {
        let nx = b.x + b.dx;
        let ny = b.y + b.dy;
        if (nx < 0 || nx > window.innerWidth) b.dx *= -1;
        if (ny < 0 || ny > window.innerHeight) b.dy *= -1;
        return { ...b, x: nx, y: ny };
      }));
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <svg style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
      {bubbles.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.color} opacity={0.18} />
      ))}
    </svg>
  );
};

const Auth = ({ onAuthSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Add your authentication logic here
    setTimeout(() => {
      setIsLoading(false);
      onAuthSuccess && onAuthSuccess();
    }, 1500);
  };

  const handleOAuth = (provider) => {
    console.log(`${provider} OAuth clicked`);
    // Add OAuth logic here
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #181824 0%, #1e293b 100%)',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
      }}
    >
      <BubbleBackground />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100vw',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}
      >
        <div
          style={{
            background: 'rgba(18,18,24,0.95)',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
            padding: '40px 32px',
            width: '400px',
            maxWidth: '90vw',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.05)'
          }}
        >
          <h2
            style={{
              textAlign: 'center',
              fontWeight: 700,
              fontSize: '32px',
              marginBottom: '8px',
              background: 'linear-gradient(90deg, #a855f7 0%, #06b6d4 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '0.5px'
            }}
          >
            SpatialHub
          </h2>
          <div style={{ 
            textAlign: 'center', 
            marginBottom: '24px', 
            color: 'rgba(255,255,255,0.8)', 
            fontSize: '16px',
            fontWeight: 400
          }}>
            Enter the future of collaboration
          </div>
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            marginBottom: '28px', 
            width: '100%',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '10px',
            padding: '4px'
          }}>
            <Button
              onClick={() => setMode('signin')}
              style={{ 
                flex: 1, 
                fontWeight: 600, 
                borderRadius: '8px',
                padding: '10px',
                background: mode === 'signin' ? 'rgba(74, 47, 189, 0.4)' : 'transparent',
                color: '#fff',
                border: 'none',
                transition: 'all 0.2s ease',
                fontSize: '14px'
              }}
            >
              Sign In
            </Button>
            <Button
              onClick={() => setMode('signup')}
              style={{ 
                flex: 1, 
                fontWeight: 600, 
                borderRadius: '8px',
                padding: '10px',
                background: mode === 'signup' ? 'rgba(74, 47, 189, 0.4)' : 'transparent',
                color: '#fff',
                border: 'none',
                transition: 'all 0.2s ease',
                fontSize: '14px'
              }}
            >
              Sign Up
            </Button>
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
            {mode === 'signup' && (
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(0,0,0,0.2)',
                  color: '#fff',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'all 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(168, 85, 247, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            )}
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              style={{
                padding: '14px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.2)',
                color: '#fff',
                fontSize: '15px',
                outline: 'none',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                e.target.style.boxShadow = '0 0 0 3px rgba(168, 85, 247, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.boxShadow = 'none';
              }}
            />
            <input
              name="password"
              type="password"
              placeholder={mode === 'signup' ? 'Create a password' : 'Enter your password'}
              value={form.password}
              onChange={handleChange}
              required
              style={{
                padding: '14px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.2)',
                color: '#fff',
                fontSize: '15px',
                outline: 'none',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                e.target.style.boxShadow = '0 0 0 3px rgba(168, 85, 247, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.boxShadow = 'none';
              }}
            />
            {mode === 'signup' && (
              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(0,0,0,0.2)',
                  color: '#fff',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'all 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(168, 85, 247, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            )}
            <Button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                marginTop: '8px',
                fontWeight: 600,
                fontSize: '16px',
                borderRadius: '10px',
                background: 'linear-gradient(90deg, #a855f7 0%, #06b6d4 100%)',
                color: '#fff',
                padding: '14px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                opacity: isLoading ? 0.8 : 1
              }}
              onMouseOver={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 16px rgba(168, 85, 247, 0.3)';
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {isLoading
                ? mode === 'signin'
                  ? 'Signing in...'
                  : 'Creating account...'
                : mode === 'signin'
                ? 'Sign In'
                : 'Create Account'}
            </Button>
          </form>

          <div style={{ 
            width: '100%', 
            margin: '24px 0 0 0', 
            textAlign: 'center', 
            fontSize: '13px', 
            color: 'rgba(255,255,255,0.6)', 
            position: 'relative' 
          }}>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '18px 0 8px 0' }}></div>
            <span style={{ 
              background: 'rgba(18,18,24,0.95)', 
              padding: '0 12px', 
              position: 'relative', 
              top: '-14px',
              fontWeight: 500
            }}>
              OR CONTINUE WITH
            </span>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '16px', 
            justifyContent: 'center', 
            width: '100%', 
            marginTop: '8px' 
          }}>
            <Button 
              type="button" 
              onClick={() => handleOAuth('Google')} 
              style={{
                ...oauthButtonStyle,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(234, 67, 53, 0.2)';
                e.target.style.borderColor = 'rgba(234, 67, 53, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(0,0,0,0.2)';
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaGoogle />
            </Button>
            <Button 
              type="button" 
              onClick={() => handleOAuth('LinkedIn')} 
              style={{
                ...oauthButtonStyle,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(40, 103, 178, 0.2)';
                e.target.style.borderColor = 'rgba(40, 103, 178, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(0,0,0,0.2)';
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaLinkedin />
            </Button>
            <Button 
              type="button" 
              onClick={() => handleOAuth('GitHub')} 
              style={{
                ...oauthButtonStyle,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(0,0,0,0.4)';
                e.target.style.borderColor = 'rgba(255,255,255,0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(0,0,0,0.2)';
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <FaGithub />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Shared OAuth button style
const oauthButtonStyle = {
  color: '#fff',
  borderRadius: '10px',
  width: '50px',
  height: '50px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '20px',
  transition: 'all 0.2s ease',
  cursor: 'pointer'
};

export default Auth;
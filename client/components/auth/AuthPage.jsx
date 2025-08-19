import { useState } from 'react';
import { Button } from '../ui/button.jsx';
import { Input } from '../ui/input.jsx';
import { Label } from '../ui/label.jsx';
import { GitBranch, Users, Mail } from 'lucide-react';

const AuthPage = ({ onAuthSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    if (errors[e.target.name]) {
      setErrors(prev => ({
        ...prev,
        [e.target.name]: ''
      }));
    }
  };

  const validateForm = (isSignUp = false) => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (isSignUp) {
      if (!formData.name) {
        newErrors.name = 'Full name is required';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters long';
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSignUp = e.target.closest('[data-state="active"]')?.getAttribute('data-value') === 'signup';
    const validationErrors = validateForm(isSignUp);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});
    setTimeout(() => {
      onAuthSuccess({
        name: formData.name || 'User',
        email: formData.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name || formData.email}`
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleOAuthLogin = (provider) => {
    setIsLoading(true);
    setTimeout(() => {
      onAuthSuccess({
        name: `User from ${provider}`,
        email: `user@${provider.toLowerCase()}.com`,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      <style>
        {`
          body, html {
            margin: 0 !important;
            padding: 0 !important;
            background-color: #1a1a2e !important;
            overflow: hidden !important;
          }

          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          [data-state="active"] {
            background-color: transparent !important;
            color: #FFFFFF !important;
            font-weight: 600 !important;
          }

          [data-state="inactive"] {
            background-color: transparent !important;
            color: #A0AEC0 !important;
          }

          /* Global Input Style Override */
          .auth-input {
            width: 100% !important;
            height: 3.25rem !important;
            padding: 0 1.25rem !important;
            background-color: #000000 !important;
            border: 1px solid #333333 !important;
            border-radius: 0.75rem !important;
            color: white !important;
            font-size: 1rem !important;
            outline: none !important;
            transition: all 0.3s ease !important;
            margin: 0 auto !important;
            display: block !important;
            box-sizing: border-box !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
          }

          .auth-input:focus {
            border-color: #3B82F6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          }

          .auth-input::placeholder {
            color: #6B7280 !important;
          }

          .auth-input:hover {
            border-color: #4B5563 !important;
          }

          .auth-label {
            color: #E2E8F0 !important;
            font-size: 1rem !important;
            font-weight: 600 !important;
            margin-bottom: 0.5rem !important;
            display: block !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
          }

          .auth-button {
            width: 100% !important;
            height: 3.25rem !important;
            background: linear-gradient(to right, #8B5CF6, #3B82F6) !important;
            color: white !important;
            font-weight: 600 !important;
            border-radius: 0.75rem !important;
            border: none !important;
            cursor: pointer !important;
            transition: all 0.3s ease !important;
            font-size: 1rem !important;
            margin-top: 1rem !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
          }

          .auth-button:hover:not(:disabled) {
            background: linear-gradient(to right, #7C3AED, #2563EB) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3) !important;
          }

          .auth-button:disabled {
            opacity: 0.7 !important;
            cursor: not-allowed !important;
          }

          .error-text {
            color: #F87171 !important;
            font-size: 0.875rem !important;
            margin-top: 0.25rem !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
          }

          .social-button {
            height: 3rem !important;
            background-color: #000000 !important;
            border: 1px solid #333333 !important;
            border-radius: 0.75rem !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer !important;
            transition: all 0.3s ease !important;
          }

          .social-button:hover:not(:disabled) {
            background-color: #1a1a1a !important;
            border-color: #3B82F6 !important;
            transform: translateY(-1px) !important;
          }
        `}
      </style>

      <div style={{
        height: '100vh',
        width: '100vw',
        backgroundColor: '#1a1a2e',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        overflow: 'hidden',
        position: 'fixed',
        top: 0,
        left: 0,
        margin: 0
      }}>
        <div style={{ width: '100%', maxWidth: '520px' }}>
          <div style={{
            backgroundColor: '#000000',
            borderRadius: '1rem',
            padding: '2.5rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid #333333',
            overflow: 'visible',
            minHeight: '380px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h1 style={{
                fontSize: '1.75rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '0.5rem',
                margin: '0 0 0.5rem 0'
              }}>
                SpatialHub
              </h1>
              <p style={{ color: '#9CA3AF', fontSize: '0.875rem', margin: '0' }}>
                Enter the future of collaboration
              </p>
            </div>

            {/* Auth Mode Buttons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.75rem',
              marginBottom: '1rem'
            }}>
              <Button
                onClick={() => setIsSignUp(false)}
                style={{
                  height: '2.5rem',
                  backgroundColor: !isSignUp ? '#8B5CF6' : '#1a1a1a',
                  color: !isSignUp ? 'white' : '#A0AEC0',
                  border: `1px solid ${!isSignUp ? '#8B5CF6' : '#333333'}`,
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Sign In
              </Button>
              <Button
                onClick={() => setIsSignUp(true)}
                style={{
                  height: '2.5rem',
                  backgroundColor: isSignUp ? '#8B5CF6' : '#1a1a1a',
                  color: isSignUp ? 'white' : '#A0AEC0',
                  border: `1px solid ${isSignUp ? '#8B5CF6' : '#333333'}`,
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Sign Up
              </Button>
            </div>

            {/* Form */}
            {!isSignUp ? (
              // Sign In
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <Label htmlFor="email" className="auth-label">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="auth-input"
                  />
                  {errors.email && <p className="error-text">{errors.email}</p>}
                </div>
                <div>
                  <Label htmlFor="password" className="auth-label">
                    Password
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="auth-input"
                  />
                  {errors.password && <p className="error-text">{errors.password}</p>}
                </div>
                <Button type="submit" disabled={isLoading} className="auth-button">
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            ) : (
              // Sign Up
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <Label htmlFor="name" className="auth-label">
                    Full Name
                  </Label>
                  <Input id="name" name="name" type="text" placeholder="Enter your name"
                    value={formData.name} onChange={handleInputChange} className="auth-input" />
                  {errors.name && <p className="error-text">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="email" className="auth-label">
                    Email
                  </Label>
                  <Input id="email" name="email" type="email" placeholder="Enter your email"
                    value={formData.email} onChange={handleInputChange} className="auth-input" />
                  {errors.email && <p className="error-text">{errors.email}</p>}
                </div>
                <div>
                  <Label htmlFor="password" className="auth-label">
                    Password
                  </Label>
                  <Input id="password" name="password" type="password" placeholder="Create a password"
                    value={formData.password} onChange={handleInputChange} className="auth-input" />
                  {errors.password && <p className="error-text">{errors.password}</p>}
                </div>
                <div>
                  <Label htmlFor="confirmPassword" className="auth-label">
                    Confirm Password
                  </Label>
                  <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm your password"
                    value={formData.confirmPassword} onChange={handleInputChange} className="auth-input" />
                  {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
                </div>
                <Button type="submit" disabled={isLoading} className="auth-button">
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </Button>
              </form>
            )}

            {/* Social Login */}
            <div style={{ marginTop: '1rem' }}>
              <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: '#333333' }}></div>
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                  <span style={{ backgroundColor: '#000000', padding: '0 1rem', color: '#9CA3AF', fontSize: '0.75rem' }}>
                    OR CONTINUE WITH
                  </span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <Button onClick={() => handleOAuthLogin('Google')} disabled={isLoading} className="social-button">
                  <Mail size={20} style={{ color: '#9CA3AF' }} />
                </Button>
                <Button onClick={() => handleOAuthLogin('LinkedIn')} disabled={isLoading} className="social-button">
                  <Users size={20} style={{ color: '#9CA3AF' }} />
                </Button>
                <Button onClick={() => handleOAuthLogin('GitHub')} disabled={isLoading} className="social-button">
                  <GitBranch size={20} style={{ color: '#9CA3AF' }} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthPage;

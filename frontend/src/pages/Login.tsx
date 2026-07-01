import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, Package2 } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: any) => {
    try {
      await login(data);
      navigate('/dashboard');
    } catch (err) {
      // Error is handled inside Context (shows Toast)
    }
  };

  return (
    <div style={containerStyle}>
      <div className="glass-card animate-fade-in" style={cardStyle}>
        {/* Header Branding */}
        <div style={headerStyle}>
          <div style={logoIconStyle}>
            <Package2 size={32} color="var(--primary)" />
          </div>
          <h1 className="text-gradient" style={titleStyle}>AETHER</h1>
          <p style={subtitleStyle}>Sign in to access your dashboard</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="e.g. admin@example.com"
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Enter a valid email address',
                },
              })}
            />
            <Mail className="form-icon" />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              {...register('password', {
                required: 'Password is required',
              })}
            />
            <Lock className="form-icon" />
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary" style={submitBtnStyle} disabled={isLoading}>
            {isLoading ? (
              <div className="btn-spinner"></div>
            ) : (
              <>
                <LogIn size={18} />
                Access Dashboard
              </>
            )}
          </button>
        </form>

        {/* Footnote Redirect */}
        <div style={footerStyle}>
          Don't have an account?{' '}
          <Link to="/register" style={linkStyle}>
            Create one now
          </Link>
        </div>
      </div>
    </div>
  );
};

// Styles
const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  padding: '1.5rem',
  background: 'var(--bg-app)',
};

const cardStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '420px',
  padding: '3rem 2.25rem',
};

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '2.5rem',
};

const logoIconStyle: React.CSSProperties = {
  display: 'inline-flex',
  padding: '0.85rem',
  borderRadius: '12px',
  background: 'rgba(147, 51, 234, 0.1)',
  border: '1px solid rgba(147, 51, 234, 0.2)',
  marginBottom: '1rem',
  boxShadow: '0 0 15px rgba(147, 51, 234, 0.15)',
};

const titleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: '2rem',
  fontWeight: 800,
  letterSpacing: '0.1em',
  marginBottom: '0.35rem',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
};

const submitBtnStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.9rem',
  marginTop: '0.75rem',
  borderRadius: '10px',
};

const footerStyle: React.CSSProperties = {
  marginTop: '2rem',
  textAlign: 'center',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
};

const linkStyle: React.CSSProperties = {
  color: 'var(--primary)',
  fontWeight: '600',
  textDecoration: 'underline',
};
export default Login;

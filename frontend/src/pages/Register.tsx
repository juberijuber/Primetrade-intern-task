import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, UserPlus, Shield, Package2 } from 'lucide-react';

export const Register: React.FC = () => {
  const { register: registerUser, isLoading } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'USER',
    },
  });

  const onSubmit = async (data: any) => {
    try {
      await registerUser(data);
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
          <p style={subtitleStyle}>Create your account and select a role</p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Jane Doe"
              {...register('name', {
                required: 'Full name is required',
                maxLength: { value: 50, message: 'Name cannot exceed 50 characters' },
              })}
            />
            <User className="form-icon" />
            {errors.name && <span className="form-error">{errors.name.message}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="e.g. user@example.com"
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
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message: 'Must include 1 uppercase letter and 1 number',
                },
              })}
            />
            <Lock className="form-icon" />
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>

          {/* Role Selection */}
          <div className="form-group">
            <label className="form-label">Account Role</label>
            <select
              className="form-input"
              style={{ appearance: 'none', paddingRight: '2rem' }}
              {...register('role', {
                required: 'Selecting a role is required',
              })}
            >
              <option value="USER" style={optionStyle}>Standard User (Read-Only)</option>
              <option value="ADMIN" style={optionStyle}>Administrator (Full CRUD Access)</option>
            </select>
            <Shield className="form-icon" />
            {errors.role && <span className="form-error">{errors.role.message}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary" style={submitBtnStyle} disabled={isLoading}>
            {isLoading ? (
              <div className="btn-spinner"></div>
            ) : (
              <>
                <UserPlus size={18} />
                Create Account
              </>
            )}
          </button>
        </form>

        {/* Footnote Redirect */}
        <div style={footerStyle}>
          Already have an account?{' '}
          <Link to="/login" style={linkStyle}>
            Sign in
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
  maxWidth: '440px',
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

const optionStyle: React.CSSProperties = {
  background: 'var(--bg-app)',
  color: 'var(--text-primary)',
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
export default Register;

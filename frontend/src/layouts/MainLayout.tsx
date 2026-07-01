import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

export const MainLayout: React.FC = () => {
  return (
    <div style={layoutWrapperStyle}>
      {/* Sticky Header */}
      <Navbar />

      {/* Page Content Shell */}
      <main className="animate-fade-in" style={contentShellStyle}>
        <Outlet />
      </main>

      {/* Subtle background blur rings */}
      <div style={ambientGlow1Style}></div>
      <div style={ambientGlow2Style}></div>
    </div>
  );
};

// Styles
const layoutWrapperStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
};

const contentShellStyle: React.CSSProperties = {
  flexGrow: 1,
  width: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '2.5rem 2rem',
  zIndex: 10,
};

const ambientGlow1Style: React.CSSProperties = {
  position: 'fixed',
  top: '20%',
  left: '10%',
  width: '400px',
  height: '400px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, hsla(271, 91%, 65%, 0.05) 0%, transparent 70%)',
  zIndex: 1,
  pointerEvents: 'none',
};

const ambientGlow2Style: React.CSSProperties = {
  position: 'fixed',
  bottom: '15%',
  right: '5%',
  width: '450px',
  height: '450px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, hsla(192, 95%, 50%, 0.04) 0%, transparent 70%)',
  zIndex: 1,
  pointerEvents: 'none',
};
export default MainLayout;

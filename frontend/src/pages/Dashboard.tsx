import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../api/axiosInstance';
import { Package, Shield, Coins, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    outOfStock: 0,
    totalValue: 0,
    recentProducts: [] as Product[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get('/products');
        if (res.data && res.data.success) {
          const products: Product[] = res.data.data.products;
          
          const total = products.length;
          const outStock = products.filter((p) => p.quantity === 0).length;
          const value = products.reduce((acc, p) => acc + p.price * p.quantity, 0);
          const recent = products.slice(0, 3);

          setStats({
            totalProducts: total,
            outOfStock: outStock,
            totalValue: value,
            recentProducts: recent,
          });
        }
      } catch (err) {
        console.error('Failed to load dashboard metrics', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div style={dashboardWrapperStyle}>
      {/* Greetings Block */}
      <header style={headerStyle}>
        <h1 style={titleStyle}>
          Welcome, <span className="text-gradient">{user?.name}</span>
        </h1>
        <p style={subtitleStyle}>Here is the current status of your database and inventory catalogue.</p>
      </header>

      {/* Grid of Metric Cards */}
      <div style={statsGridStyle}>
        {/* Metric 1: Total Products */}
        <div className="glass-card" style={statCardStyle}>
          <div style={{ ...iconContainerStyle, background: 'rgba(147, 51, 234, 0.1)', color: 'var(--primary)' }}>
            <Package size={22} />
          </div>
          <div>
            <div style={statLabelStyle}>Total Products</div>
            <div style={statValueStyle}>{loading ? '...' : stats.totalProducts}</div>
          </div>
        </div>

        {/* Metric 2: Stock Alert */}
        <div className="glass-card" style={statCardStyle}>
          <div style={{ ...iconContainerStyle, background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
            <AlertCircle size={22} />
          </div>
          <div>
            <div style={statLabelStyle}>Out of Stock</div>
            <div style={statValueStyle}>{loading ? '...' : stats.outOfStock}</div>
          </div>
        </div>

        {/* Metric 3: Total Asset Value */}
        <div className="glass-card" style={statCardStyle}>
          <div style={{ ...iconContainerStyle, background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
            <Coins size={22} />
          </div>
          <div>
            <div style={statLabelStyle}>Inventory Value</div>
            <div style={statValueStyle}>
              {loading ? '...' : `$${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </div>
          </div>
        </div>

        {/* Metric 4: Role Permissions */}
        <div className="glass-card" style={statCardStyle}>
          <div style={{ ...iconContainerStyle, background: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary)' }}>
            <Shield size={22} />
          </div>
          <div>
            <div style={statLabelStyle}>Account Privileges</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.35rem' }}>
              <span className={`badge badge-${user?.role.toLowerCase()}`}>
                {user?.role === 'ADMIN' ? 'Administrator' : 'Standard'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column details section */}
      <div style={detailGridStyle}>
        {/* Left column: Recent products preview */}
        <section className="glass-card" style={detailCardStyle}>
          <div style={cardHeaderStyle}>
            <h3 style={cardTitleStyle}>Recent Additions</h3>
            <button className="btn btn-secondary" onClick={() => navigate('/products')} style={viewAllBtnStyle}>
              Catalog
              <ArrowRight size={14} />
            </button>
          </div>
          
          {loading ? (
            <div style={cardLoaderStyle}>Retrieving records...</div>
          ) : stats.recentProducts.length > 0 ? (
            <div style={listStyle}>
              {stats.recentProducts.map((p) => (
                <div key={p.id} style={listItemStyle}>
                  <div style={listTextWrapperStyle}>
                    <div style={listNameStyle}>{p.name}</div>
                    <div style={listPriceStyle}>${p.price.toFixed(2)}</div>
                  </div>
                  <span className={`badge ${p.quantity > 0 ? 'badge-instock' : 'badge-outofstock'}`} style={{ fontSize: '0.7rem' }}>
                    {p.quantity > 0 ? `${p.quantity} Units` : 'Sold Out'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div style={emptyStateStyle}>No products registered in the system yet.</div>
          )}
        </section>

        {/* Right column: Quick Controls / DB Health */}
        <section className="glass-card" style={detailCardStyle}>
          <h3 style={{ ...cardTitleStyle, marginBottom: '1.25rem' }}>System Controls</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
            Depending on your role, you can run CRUD operations on products, update catalogs, or review API specifications in Swagger.
          </p>

          <div style={buttonGroupStyle}>
            <button className="btn btn-primary" onClick={() => navigate('/products')} style={{ justifyContent: 'flex-start' }}>
              <ShoppingBag size={16} />
              Open Inventory Catalog
            </button>
            <a
              href="http://localhost:5000/api-docs"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ justifyContent: 'flex-start' }}
            >
              <Package size={16} />
              Swagger API Documentation
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

// Styles
const dashboardWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontWeight: 800,
};

const subtitleStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  fontSize: '0.95rem',
};

const statsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem',
};

const statCardStyle: React.CSSProperties = {
  padding: '1.75rem 1.5rem',
  display: 'flex',
  alignItems: 'center',
  gap: '1.25rem',
};

const iconContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '46px',
  height: '46px',
  borderRadius: '10px',
};

const statLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: 'var(--text-secondary)',
};

const statValueStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontFamily: 'var(--font-display)',
  fontWeight: 700,
  marginTop: '0.25rem',
};

const detailGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '3fr 2fr',
  gap: '2rem',
};

const detailCardStyle: React.CSSProperties = {
  padding: '2rem',
};

const cardHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '1.5rem',
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontWeight: 700,
};

const viewAllBtnStyle: React.CSSProperties = {
  padding: '0.35rem 0.75rem',
  fontSize: '0.75rem',
  borderRadius: '6px',
};

const cardLoaderStyle: React.CSSProperties = {
  padding: '2rem 0',
  textAlign: 'center',
  color: 'var(--text-muted)',
};

const listStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const listItemStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.85rem 1.25rem',
  background: 'rgba(255, 255, 255, 0.015)',
  border: '1px solid var(--border-glass)',
  borderRadius: '8px',
};

const listTextWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.15rem',
};

const listNameStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  fontWeight: 500,
};

const listPriceStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: 'var(--primary)',
  fontWeight: 600,
};

const emptyStateStyle: React.CSSProperties = {
  padding: '2.5rem 0',
  textAlign: 'center',
  color: 'var(--text-muted)',
  fontSize: '0.9rem',
};

const buttonGroupStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

// Responsive style injector for mobile layout
const dashMediaQuery = document.createElement("style");
dashMediaQuery.innerText = `
  @media (max-width: 900px) {
    div[style*="detailGridStyle"] {
      grid-template-columns: 1fr !important;
    }
  }
`;
document.head.appendChild(dashMediaQuery);
export default Dashboard;

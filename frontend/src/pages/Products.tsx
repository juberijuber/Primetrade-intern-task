import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import axiosInstance from '../api/axiosInstance';
import { ProductForm } from '../components/ProductForm';
import { Search, Plus, Edit2, Trash2, PackageOpen } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export const Products: React.FC = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const isAdmin = user?.role === 'ADMIN';

  const fetchProducts = useCallback(async (searchQuery = '') => {
    setLoading(true);
    try {
      const url = searchQuery ? `/products?search=${encodeURIComponent(searchQuery)}` : '/products';
      const res = await axiosInstance.get(url);
      if (res.data && res.data.success) {
        setProducts(res.data.data.products);
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to retrieve products catalog.';
      showError(msg);
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Live Search trigger on input change
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts(search);
    }, 400); // 400ms debounce
    return () => clearTimeout(delayDebounce);
  }, [search, fetchProducts]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleFormSubmit = async (formData: any) => {
    setActionLoading(true);
    try {
      if (editingProduct) {
        // Edit flow
        const res = await axiosInstance.put(`/products/${editingProduct.id}`, formData);
        if (res.data && res.data.success) {
          showSuccess(`Product "${formData.name}" updated successfully.`);
          handleCloseModal();
          fetchProducts(search);
        }
      } else {
        // Create flow
        const res = await axiosInstance.post('/products', formData);
        if (res.data && res.data.success) {
          showSuccess(`Product "${formData.name}" created successfully.`);
          handleCloseModal();
          fetchProducts(search);
        }
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to save product configurations.';
      showError(msg);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This action is permanent.`)) {
      try {
        const res = await axiosInstance.delete(`/products/${id}`);
        if (res.data && res.data.success) {
          showSuccess(`Product "${name}" deleted successfully.`);
          fetchProducts(search);
        }
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Failed to delete product.';
        showError(msg);
      }
    }
  };

  return (
    <div style={wrapperStyle}>
      {/* Catalog Title Block */}
      <header style={headerStyle}>
        <div>
          <h1 style={titleStyle}>Product Catalog</h1>
          <p style={subtitleStyle}>Browse and search through your database inventory details.</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={handleOpenCreate}>
            <Plus size={18} />
            Create Product
          </button>
        )}
      </header>

      {/* Control Actions (Search Bar) */}
      <div className="glass-card" style={controlsStyle}>
        <div style={searchWrapperStyle}>
          <Search size={18} style={searchIconStyle} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Search by product name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Database Listing Table */}
      <div className="glass-card animate-fade-in" style={tableCardStyle}>
        {loading ? (
          <div style={emptyContainerStyle}>
            <div className="btn-spinner" style={{ width: '40px', height: '40px', borderTopColor: 'var(--primary)' }}></div>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Synchronizing inventory...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Description</th>
                  <th>Unit Price</th>
                  <th>Stock Quantity</th>
                  {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)', minWidth: '150px' }}>{p.name}</td>
                    <td style={{ color: 'var(--text-secondary)', maxWidth: '350px', fontSize: '0.9rem' }}>
                      {p.description.length > 100 ? `${p.description.substring(0, 100)}...` : p.description}
                    </td>
                    <td style={{ color: 'var(--primary)', fontWeight: 600 }}>${p.price.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${p.quantity > 0 ? 'badge-instock' : 'badge-outofstock'}`}>
                        {p.quantity > 0 ? `${p.quantity} Units` : 'Out of Stock'}
                      </span>
                    </td>
                    {isAdmin && (
                      <td style={actionsColumnStyle}>
                        <button className="btn btn-secondary" onClick={() => handleOpenEdit(p)} style={actionBtnStyle} title="Edit Spec">
                          <Edit2 size={14} color="var(--secondary)" />
                        </button>
                        <button className="btn btn-secondary" onClick={() => handleDelete(p.id, p.name)} style={actionBtnStyle} title="Delete Record">
                          <Trash2 size={14} color="var(--danger)" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={emptyContainerStyle}>
            <PackageOpen size={48} color="var(--text-muted)" />
            <h3 style={{ margin: '1rem 0 0.25rem 0', fontWeight: 600 }}>No Products Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {search ? 'No match found for your search query.' : 'Click "Create Product" above to insert your first record.'}
            </p>
          </div>
        )}
      </div>

      {/* Reusable Product Form Modal overlay */}
      {isModalOpen && (
        <>
          <div className="modal-overlay" onClick={handleCloseModal}></div>
          <div className="modal-content glass-card">
            <ProductForm
              initialData={editingProduct || undefined}
              onSubmit={handleFormSubmit}
              onCancel={handleCloseModal}
              isLoading={actionLoading}
            />
          </div>
        </>
      )}
    </div>
  );
};

// Styles
const wrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '1rem',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontWeight: 800,
};

const subtitleStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  fontSize: '0.95rem',
};

const controlsStyle: React.CSSProperties = {
  padding: '1.25rem',
};

const searchWrapperStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
};

const searchIconStyle: React.CSSProperties = {
  position: 'absolute',
  left: '1rem',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'var(--text-muted)',
  pointerEvents: 'none',
};

const tableCardStyle: React.CSSProperties = {
  padding: '1rem',
};

const emptyContainerStyle: React.CSSProperties = {
  padding: '5rem 2rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
};

const actionsColumnStyle: React.CSSProperties = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'center',
  alignItems: 'center',
};

const actionBtnStyle: React.CSSProperties = {
  padding: '0.45rem',
  borderRadius: '6px',
};
export default Products;

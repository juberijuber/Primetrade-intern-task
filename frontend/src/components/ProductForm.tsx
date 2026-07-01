import React from 'react';
import { useForm } from 'react-hook-form';
import { Package, FileText, DollarSign, Layers, Check, X } from 'lucide-react';

interface ProductFormData {
  name: string;
  description: string;
  price: number;
  quantity: number;
}

interface ProductFormProps {
  initialData?: ProductFormData;
  onSubmit: (data: ProductFormData) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: initialData || {
      name: '',
      description: '',
      price: undefined,
      quantity: undefined,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="animate-fade-in" style={formWrapperStyle}>
      <h2 style={titleStyle}>{initialData ? 'Modify Product' : 'Register Product'}</h2>
      <p style={subtitleStyle}>
        {initialData
          ? 'Update the specifications and storage details of the product.'
          : 'Define a new product entry to publish to the active catalog.'}
      </p>

      {/* Product Name */}
      <div className="form-group">
        <label className="form-label">Product Name</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. Mechanical Keyboard"
          {...register('name', {
            required: 'Product name is required',
            maxLength: { value: 100, message: 'Name cannot exceed 100 characters' },
          })}
        />
        <Package className="form-icon" />
        {errors.name && <span className="form-error">{errors.name.message}</span>}
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-input"
          placeholder="Detailed specifications, dimensions, features..."
          style={{ minHeight: '100px', resize: 'vertical', paddingLeft: '2.75rem' }}
          {...register('description', {
            required: 'Product description is required',
            maxLength: { value: 1000, message: 'Description cannot exceed 1000 characters' },
          })}
        />
        <FileText className="form-icon" style={{ top: '2.3rem' }} />
        {errors.description && <span className="form-error">{errors.description.message}</span>}
      </div>

      {/* Double Column for Price and Quantity */}
      <div style={gridStyle}>
        {/* Price */}
        <div className="form-group">
          <label className="form-label">Unit Price ($)</label>
          <input
            type="number"
            step="0.01"
            className="form-input"
            placeholder="0.00"
            {...register('price', {
              required: 'Price is required',
              min: { value: 0.01, message: 'Price must be greater than zero' },
            })}
          />
          <DollarSign className="form-icon" />
          {errors.price && <span className="form-error">{errors.price.message}</span>}
        </div>

        {/* Quantity */}
        <div className="form-group">
          <label className="form-label">Stock Quantity</label>
          <input
            type="number"
            className="form-input"
            placeholder="0"
            {...register('quantity', {
              required: 'Quantity is required',
              min: { value: 0, message: 'Quantity cannot be negative' },
            })}
          />
          <Layers className="form-icon" />
          {errors.quantity && <span className="form-error">{errors.quantity.message}</span>}
        </div>
      </div>

      {/* Submit / Cancel Buttons */}
      <div style={actionsStyle}>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isLoading} style={{ flex: 1 }}>
          <X size={16} />
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ flex: 1 }}>
          {isLoading ? (
            <div className="btn-spinner"></div>
          ) : (
            <>
              <Check size={16} />
              Save Details
            </>
          )}
        </button>
      </div>
    </form>
  );
};

// Styles
const formWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontFamily: 'var(--font-display)',
  marginBottom: '0.25rem',
  color: 'var(--text-primary)',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  marginBottom: '2rem',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1.25rem',
};

const actionsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',
  marginTop: '1rem',
};

// Inline button spinner style injector
const buttonSpinnerStyle = document.createElement("style");
buttonSpinnerStyle.innerText = `
  .btn-spinner {
    width: 18px;
    height: 18px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-top: 2px solid white;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
`;
document.head.appendChild(buttonSpinnerStyle);
export default ProductForm;

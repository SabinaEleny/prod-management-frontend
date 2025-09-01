import { useState, useEffect } from 'react';
import type { Product } from '../services/productService';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Omit<Product, '_id'> | Product) => void;
  productToEdit?: Product | null;
}

const ProductModal = ({ isOpen, onClose, onSave, productToEdit }: ProductModalProps) => {
  const [formData, setFormData] = useState({ name: '', category: '', price: 0, stock: 0 });

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        category: productToEdit.category,
        price: productToEdit.price,
        stock: productToEdit.stock,
      });
    } else {
      setFormData({ name: '', category: '', price: 0, stock: 0 });
    }
  }, [productToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'price' || name === 'stock' ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(productToEdit ? { ...productToEdit, ...formData } : formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-[var(--card)] text-[var(--card-foreground)] p-6 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 bg-transparent border rounded-md border-[var(--border)]" required />
          </div>
          <div className="space-y-1">
            <label htmlFor="category" className="text-sm font-medium">Category</label>
            <input id="category" name="category" value={formData.category} onChange={handleChange} className="w-full p-2 bg-transparent border rounded-md border-[var(--border)]" required />
          </div>
          <div className="space-y-1">
            <label htmlFor="price" className="text-sm font-medium">Price</label>
            <input id="price" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} className="w-full p-2 bg-transparent border rounded-md border-[var(--border)]" required />
          </div>
          <div className="space-y-1">
            <label htmlFor="stock" className="text-sm font-medium">Stock</label>
            <input id="stock" name="stock" type="number" value={formData.stock} onChange={handleChange} className="w-full p-2 bg-transparent border rounded-md border-[var(--border)]" required />
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-[var(--muted)] hover:opacity-80">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
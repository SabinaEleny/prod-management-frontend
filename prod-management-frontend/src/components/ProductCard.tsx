import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct, type Product } from '../services/productService';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { Edit, Trash2 } from 'lucide-react';

type ProductCardProps = {
  product: Product;
  onEdit: () => void;
};

const ProductCard = ({ product, onEdit }: ProductCardProps) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isExpanded, setIsExpanded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const isAdmin = user?.role === 'admin';

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      deleteMutation.mutate(product._id);
    }
  };

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= product.stock) {
      addToCart(product, quantity);
      setQuantity(1);
    }
  };

  return (
    <div className="relative bg-[var(--card)] text-[var(--card-foreground)] rounded-lg shadow-md overflow-hidden flex flex-col border border-[var(--border)]">
      {isAdmin && (
        <div className="absolute top-2 right-2 flex gap-2 z-10">
          <button onClick={onEdit} className="p-1.5 bg-[var(--background)] rounded-full hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors">
            <Edit size={16} />
          </button>
          <button onClick={handleDelete} className="p-1.5 bg-[var(--background)] rounded-full hover:bg-[var(--destructive)] hover:text-[var(--destructive-foreground)] transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      )}
      <div className="p-4 flex-grow">
        <h3 className="text-lg font-bold truncate">{product.name}</h3>
        <p className="text-xl font-semibold text-[var(--primary)] mt-1">${product.price.toFixed(2)}</p>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] mt-2"
        >
          {isExpanded ? 'See less' : 'See more...'}
        </button>
        {isExpanded && (
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <p><span className="font-semibold">Category:</span> {product.category}</p>
            <p><span className="font-semibold">In Stock:</span> {product.stock} units</p>
          </div>
        )}
      </div>
      <div className="bg-[var(--muted)]/20 p-4 border-t border-[var(--border)] flex items-center gap-3">
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          min="1" max={product.stock}
          className="w-16 p-2 text-center bg-transparent border rounded-md border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || quantity > product.stock}
          className="flex-1 py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:bg-[var(--muted)] disabled:cursor-not-allowed"
        >
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
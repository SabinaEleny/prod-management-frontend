import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';

const CartPopup = () => {
  const { cartItems, cartTotal, closeCart } = useCart();

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-[var(--card)] text-[var(--card-foreground)] rounded-md shadow-lg border border-[var(--border)] z-20">
      <div className="p-4">
        {cartItems.length > 0 ? (
          <div className="space-y-4">
            {cartItems.slice(0, 3).map(({ product, quantity }) => (
              <div key={product._id} className="flex items-center gap-3">
                <div className="flex-grow">
                  <p className="font-semibold text-sm truncate">{product.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">Cantitate: {quantity}</p>
                </div>
                <p className="font-bold text-sm">${(product.price * quantity).toFixed(2)}</p>
              </div>
            ))}
            {cartItems.length > 3 && <p className="text-center text-sm text-[var(--muted-foreground)]">... și altele</p>}
          </div>
        ) : (
          <p className="text-center py-4">The cart is empty.</p>
        )}
      </div>
      {cartItems.length > 0 && (
        <div className="p-4 border-t border-[var(--border)]">
          <div className="flex justify-between font-bold text-md mb-3">
            <span>Total:</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <Link
            to="/cart"
            onClick={closeCart}
            className="block w-full text-center py-2 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
          >
            See Shopping Cart
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPopup;
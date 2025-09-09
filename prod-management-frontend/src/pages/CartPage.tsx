import { useCart } from '../hooks/useCart';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { createOrder } from '../services/orderService';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const checkoutMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      alert('Order placed successfully!');
      clearCart();
      navigate('/');
    },
    onError: (error) => {
      console.error("Checkout failed:", error);
      alert('There was an error placing your order. Please try again.');
    },
  });

  const handleCheckout = () => {
    checkoutMutation.mutate(cartItems);
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-[var(--muted-foreground)] mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-4">
          {cartItems.map(({ product, quantity }) => (
            <div key={product._id} className="flex items-center gap-4 p-4 rounded-lg bg-[var(--card)] border border-[var(--border)]">
              <div className="flex-grow">
                <p className="font-bold">{product.name}</p>
                <p className="text-sm text-[var(--muted-foreground)]">${product.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => updateQuantity(product._id, Math.max(1, parseInt(e.target.value) || 1))}
                  min="1" max={product.stock}
                  className="w-16 p-2 text-center bg-transparent border rounded-md border-[var(--border)]"
                />
                <button onClick={() => removeFromCart(product._id)} className="text-[var(--destructive)] hover:opacity-80">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] rounded-lg border border-[var(--border)] p-6 space-y-4">
          <h2 className="text-xl font-bold border-b border-[var(--border)] pb-3">Delivery & Payment</h2>
          <div className="space-y-1">
            <label htmlFor="address" className="text-sm font-medium">Address</label>
            <input id="address" type="text" placeholder="Enter your address" className="w-full p-2 bg-transparent border rounded-md border-[var(--border)]" />
          </div>
          <div className="space-y-1">
            <label htmlFor="payment" className="text-sm font-medium">Payment Method</label>
            <select id="payment" className="w-full p-2 bg-[var(--card)] border rounded-md border-[var(--border)]">
              <option>Cash on delivery</option>
              <option>Card</option>
            </select>
          </div>
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] rounded-lg border border-[var(--border)] p-6 space-y-4 sticky top-24">
          <h2 className="text-xl font-bold border-b border-[var(--border)] pb-3">Order Summary</h2>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-[var(--border)] pt-3">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={checkoutMutation.isPending}
            className="w-full mt-4 py-3 font-semibold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:opacity-50"
          >
            {checkoutMutation.isPending ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
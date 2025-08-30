import { Home, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import type { CartItem } from '../context/cartDefinitions.ts';

const Header = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 left-0 right-0 bg-[var(--background-dark)] shadow-md z-10">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-[var(--primary-foreground)]">
          E-Shop
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/" title="Home">
            <Home className="h-6 w-6 text-[var(--primary-foreground)]" />
          </Link>
          <button className="relative" title="Shopping Cart">
            <ShoppingCart className="h-6 w-6 text-[var(--primary-foreground)]" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--destructive)] text-[var(--destructive-foreground)] text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {totalItems}
                            </span>
            )}
          </button>
          <Link to="/profile" title="My Profile">
            <User className="h-6 w-6 text-[var(--primary-foreground)]" />
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
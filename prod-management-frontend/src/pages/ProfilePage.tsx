import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { fetchUserOrders } from '../services/orderService';
import { Package, Calendar, User as UserIcon } from 'lucide-react';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { data: orders = [], isLoading, isError } = useQuery({
    queryKey: ['orders'],
    queryFn: fetchUserOrders,
    enabled: !!user,
  });

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      await logout();
      navigate('/login');
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const isAdmin = user.role === 'admin';
  const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 bg-[var(--card)] rounded-xl shadow-lg overflow-hidden">
        <div className="bg-[var(--primary)] p-6 flex items-center gap-4">
          <div className="w-16 h-16 bg-[var(--primary-foreground)] text-[var(--primary)] rounded-full flex items-center justify-center text-2xl font-bold">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--primary-foreground)]">My Profile</h1>
            <div className="w-20 h-1 bg-[var(--primary-foreground)] mt-1 rounded-full"/>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[var(--muted-foreground)]">First Name</label>
              <p className="font-semibold text-lg">{user.firstName}</p>
            </div>
            <div>
              <label className="text-xs text-[var(--muted-foreground)]">Last Name</label>
              <p className="font-semibold text-lg">{user.lastName}</p>
            </div>
          </div>
          <div>
            <label className="text-xs text-[var(--muted-foreground)]">Email</label>
            <p className="font-semibold text-lg break-all">{user.email}</p>
          </div>
          <div>
            <label className="text-xs text-[var(--muted-foreground)]">Role</label>
            <p className="font-semibold text-lg capitalize">{user.role}</p>
          </div>
          <div className="pt-4">
            <button onClick={handleLogout} className="w-full py-2.5 font-bold rounded-md transition-colors bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
              Log Out
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <h2 className="text-3xl font-bold mb-6">
          {isAdmin ? 'All User Orders' : 'My Orders'}
        </h2>
        <div className="space-y-4">
          {isLoading ? (
            <p>Loading orders...</p>
          ) : isError ? (
            <p className="text-[var(--destructive)]">Could not load orders.</p>
          ) : orders.length > 0 ? (
            orders.map(order => (
              <div key={order._id} className="bg-[var(--card)] p-4 rounded-lg shadow-md border border-[var(--border)]">
                <div className="flex justify-between items-center border-b border-[var(--border)] pb-2 mb-2">
                  <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)]">
                    <div className="flex items-center gap-2">
                      <Calendar size={16}/>
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    {isAdmin && typeof order.user === 'object' && (
                      <div className="flex items-center gap-2 border-l border-[var(--border)] pl-4">
                        <UserIcon size={16} />
                        <span>{order.user.firstName} {order.user.lastName}</span>
                      </div>
                    )}
                  </div>
                  <p className="font-bold text-lg">${order.totalAmount.toFixed(2)}</p>
                </div>
                <div className="space-y-2">
                  {order.productsPurchased.map(item => (
                    item.product && typeof item.product === 'object' && (
                      <div key={item._id} className="flex items-center gap-2 text-sm">
                        <Package size={16} className="text-[var(--primary)]"/>
                        <span>
                          {item.quantity} x {item.product.name}
                        </span>
                      </div>
                    )
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p>No orders found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
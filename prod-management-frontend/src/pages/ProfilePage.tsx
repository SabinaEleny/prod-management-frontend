import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      await logout();
      navigate('/login');
    }
  };

  if (!user) {
    return <div>Loading user profile...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))] rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold mb-4 border-b pb-2 border-[hsl(var(--border))]">
          My Profile
        </h1>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="font-semibold">First Name:</span>
            <span>{user.firstName}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Last Name:</span>
            <span>{user.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Email:</span>
            <span>{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Role:</span>
            <span className="capitalize">{user.role}</span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[hsl(var(--border))]">
          <button
            onClick={handleLogout}
            className="w-full py-2 px-4 font-semibold rounded-md transition-colors bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))] hover:opacity-90"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
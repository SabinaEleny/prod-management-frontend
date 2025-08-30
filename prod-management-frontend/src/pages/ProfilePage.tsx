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

  if (!user) return <div className="text-center p-10">Loading user profile...</div>;

  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="
        rounded-2xl shadow-2xl border border-[var(--muted)]
        bg-[var(--card,rgba(0,0,0,0.25))] backdrop-blur
        overflow-hidden
      ">
        {/* Header */}
        <div className="bg-[var(--primary)] text-[var(--primary-foreground)] p-8">
          <div className="flex items-center gap-5">
            <div className="
              w-16 h-16 rounded-full flex items-center justify-center
              bg-[var(--primary-foreground)] text-[var(--primary)]
              font-extrabold text-2xl shadow
            ">
              {initials || 'U'}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">My Profile</h1>
              <div className="mt-2 h-px w-24 bg-[var(--primary-foreground)]/40" />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 bg-[var(--card)]">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-[var(--muted-foreground)] font-semibold">First Name</dt>
              <dd className="text-lg font-medium text-[var(--foreground)]">{user.firstName}</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--muted-foreground)] font-semibold">Last Name</dt>
              <dd className="text-lg font-medium text-[var(--foreground)]">{user.lastName}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-[var(--muted-foreground)] font-semibold">Email</dt>
              <dd className="text-lg font-medium text-[var(--foreground)] break-all">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--muted-foreground)] font-semibold">Role</dt>
              <dd className="text-lg font-medium text-[var(--foreground)] capitalize">{user.role}</dd>
            </div>
          </dl>
        </div>

        {/* Footer */}
        <div className="p-6 bg-[var(--background)]/60 border-t border-[var(--muted)]">
          <button
            onClick={handleLogout}
            className="
              w-full py-3 rounded-lg font-bold
              bg-[var(--primary)] text-[var(--primary-foreground)]
              hover:opacity-90 active:scale-95 transition
              shadow-md
            "
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

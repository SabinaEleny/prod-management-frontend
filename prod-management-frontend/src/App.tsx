import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import Layout from './pages/Layout';
import { useAuth } from './hooks/useAuth';
import type { User as UserData } from './authentification/authService';
import CartPage from './pages/CartPage';

function App() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();

  const handleLoginSuccess = (user: UserData) => {
    login(user);
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading application...
      </div>
    );
  }
//
  return (
    <Routes>
      <Route
        path="/login"
        element={
          !isAuthenticated ? (
            <AuthPage onAuthSuccess={handleLoginSuccess} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/"
        element={
          isAuthenticated ? <Layout /> : <Navigate to="/login" replace />
        }
      >
        <Route index element={<HomePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="cart" element={<CartPage />} />
      </Route>

      <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
    </Routes>
  );
}

export default App;
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header />
      <main className="flex flex-grow container mx-auto px-4 pt-8 pb-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
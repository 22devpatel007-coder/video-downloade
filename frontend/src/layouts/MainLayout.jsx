import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-page mx-auto px-4 md:px-6 lg:px-8 py-8 flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
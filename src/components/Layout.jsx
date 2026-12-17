import { Outlet } from 'react-router-dom';
import CartDrawer from './CartDrawer';
import Footer from './Footer';
import Header from './Header';
import ScrollToTop from './ScrollToTop';
import ToastViewport from './ToastViewport';

export default function Layout() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <CartDrawer />
      <ToastViewport />
    </div>
  );
}

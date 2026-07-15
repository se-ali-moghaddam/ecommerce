import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider } from './store/StoreContext';
import { RouterProvider, useRouter } from './store/RouterContext';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ShopPage from './pages/ShopPage';

function Routes() {
  const { route } = useRouter();

  const page = (() => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'product':
        return <ProductPage id={route.id} />;
      case 'shop':
        return <ShopPage category={route.category} />;
      default:
        return <HomePage />;
    }
  })();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={route.name + ('id' in route ? route.id : '') + ('category' in route ? route.category : '')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {page}
      </motion.main>
    </AnimatePresence>
  );
}

function AppShell() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Routes />
      <Footer />
      <CartDrawer />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <RouterProvider>
      <StoreProvider>
        <AnimatePresence>{loading && <Loader />}</AnimatePresence>
        <AppShell />
      </StoreProvider>
    </RouterProvider>
  );
}

import { Outlet } from "react-router-dom";
import Navbar from "./pages/components/NavBar";
import Footer from "./pages/components/Footer";
import CartDrawer from "./pages/components/CartDrawer";
import { ScrollToTop } from "./router/scrollToTop";

function App() {
  return (
    <div className="min-h screen bg-brand-forest text-brand-cream font-body">
      <ScrollToTop />
      <Navbar />
      <CartDrawer />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;

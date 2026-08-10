import { Outlet } from "react-router-dom";
import Navbar from "./pages/components/NavBar";
import Footer from "./pages/components/Footer";
import CartDrawer from "./pages/components/CartDrawer";
import { ScrollToTop } from "./router/scrollToTop";
import { useSelector } from "react-redux";
import { useCheckUserShoppingCart } from "./store/hooks/useCheckUserShoppingCart";

function App() {
  const { userAuthenticated } = useSelector((state) => state.authentication);

  useCheckUserShoppingCart(userAuthenticated);
  console.log("userAuthenticated", userAuthenticated);
  return (
    <div className="min-h-screen bg-brand-forest text-brand-cream ">
      <div className="absolute top-40 left-0 w-96 h-96 bg-brand-leaf/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />
      <ScrollToTop />
      <Navbar />
      <CartDrawer />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;

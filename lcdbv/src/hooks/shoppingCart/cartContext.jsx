import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  startAddProductToShoppingCart,
  startClearShoppingCart,
  startDecreaseQuantityOfProductInShoppingCart,
  startIncreaseQuantityOfProductInShoppingCart,
  startRemoveProductInShoppingCart,
  startResetShoppingCart,
  startUpdateShoppingCart,
} from "../../store/shoppingcart/shoppingCartThunk";
import { useDispatch } from "react-redux";

const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dispatch = useDispatch();
  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen((v) => !v);

  const updateShoppingCart = async (updatedCart) => {
    await dispatch(startUpdateShoppingCart(updatedCart));
  };

  const addProductToCart = (product) => {
    dispatch(startAddProductToShoppingCart(product));
  };

  const increaseQuantity = (productId) => {
    dispatch(startIncreaseQuantityOfProductInShoppingCart(productId));
  };

  const decreaseQuantity = (productId) => {
    dispatch(startDecreaseQuantityOfProductInShoppingCart(productId));
  };

  const removeProduct = (productId) => {
    dispatch(startRemoveProductInShoppingCart(productId));
  };

  const clearShoppingCart = () => {
    dispatch(startClearShoppingCart());
  };

  const resetShoppingCart = () => {
    dispatch(startResetShoppingCart());
  };

  const value = {
    updateShoppingCart,
    addProductToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    clearShoppingCart,
    resetShoppingCart,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    toggleDrawer,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

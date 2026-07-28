import { nanoid } from "nanoid";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { startLoadShoppingCart } from "../shoppingcart/shoppingCartThunk";

const getCartKey = (userId) => `shopping-cart-${userId}`;

const readStoredCart = (userId) => {
  const key = getCartKey(userId);
  const stored = localStorage.getItem(key);

  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error("Error parsing shopping cart:", error);
    localStorage.removeItem(key);
    return null;
  }
};

const createEmptyCart = ({ id, username }) => ({
  shoppingCartId: nanoid(),
  buyer: {
    firstname: "",
    lastname: "",
    email: "",
    address: "",
    phone: { areacode: "", number: "" },
    user: { id, username },
  },
  products: [],
  total: 0,
});

export const useCheckUserShoppingCart = (loggedUser) => {
  const dispatch = useDispatch();
  const userId = loggedUser?.id;
  const username = loggedUser?.username;

  useEffect(() => {
    if (!userId) return;

    const storedCart = readStoredCart(userId);

    if (storedCart) {
      dispatch(startLoadShoppingCart(storedCart));
      return;
    }

    const newCart = createEmptyCart({ id: userId, username });
    localStorage.setItem(getCartKey(userId), JSON.stringify(newCart));
    dispatch(startLoadShoppingCart(newCart));
  }, [userId, username, dispatch]);
};

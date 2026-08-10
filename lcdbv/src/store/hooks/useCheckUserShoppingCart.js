import { nanoid } from "nanoid";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  startCreateShoppingCart,
  startLoadShoppingCart,
} from "../shoppingcart/shoppingCartThunk";

const getCartKey = (userId) => `shopping-cart-${userId}`;

const readStoredCart = (userId) => {
  const key = getCartKey(userId);
  const stored = localStorage.getItem(key);

  console.log("storedCartInLocalStorage", JSON.parse(stored));

  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error("Error parsing shopping cart:", error);
    localStorage.removeItem(key);
    return null;
  }
};

export const createEmptyCart = ({ id, username }) => ({
  shoppingCartId: nanoid(),
  status: "ACTIVE",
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
  console.log(userId);

  useEffect(async () => {
    if (!loggedUser?.id) return;

    const storedCart = readStoredCart(userId);
    console.log("storedCart", storedCart);
    if (storedCart?.shoppingCartId) {
      dispatch(startLoadShoppingCart(storedCart));
      return;
    }

    const newCart = createEmptyCart({ id: userId, username });
    console.log("newCart", newCart);
    const shoppingCart = await dispatch(startCreateShoppingCart(newCart));

    console.log("shoppingCart", shoppingCart);
    localStorage.setItem(getCartKey(userId), JSON.stringify(newCart));

    dispatch(startLoadShoppingCart(newCart));
  }, [userId, username, dispatch]);
};

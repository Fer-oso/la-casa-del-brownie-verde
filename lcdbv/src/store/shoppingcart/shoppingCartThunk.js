import { toast } from "sonner";
import { nanoid } from "nanoid";
import {
  addProductToShoppingCart,
  clearShoppingCart,
  createShoppingCart,
  loadShoppingCart,
  removeProductOfShoppingCart,
  resetShoppingCart,
  setBuyerInfo,
  updateProductInShoppingCart,
} from "./shoppingCartSlice";
import {
  createShoppingCartService,
  updateShoppingCartService,
} from "../../providers/services/shoppingcart/shoppingCartService";

export const startLoadShoppingCart = (shoppingcart) => {
  return async (dispatch) => {
    if (shoppingcart) dispatch(loadShoppingCart(shoppingcart));
  };
};

export const startAddProductToShoppingCart = (productSelected) => {
  return async (dispatch, getState) => {
    const { products } = getState().shoppingCart;

    const productAlreadyInCart = products.some(
      (item) => item.product.id === productSelected.id,
    );

    if (productAlreadyInCart) {
      await dispatch(
        startIncreaseQuantityOfProductInShoppingCart(productSelected.id),
      );
      return;
    }

    const newProduct = {
      product: productSelected,
      quantity: 1,
      subtotal: productSelected.price,
    };

    await dispatch(addProductToShoppingCart(newProduct));
  };
};

export const startRemoveProductInShoppingCart = (productId) => {
  return async (dispatch, getState) => {
    const { products } = getState().shoppingCart;

    const productExists = products.some(
      (item) => item.product.id === productId,
    );

    if (!productExists) {
      throw new Error(`Product ${productId} not found in shopping cart`);
    }

    const updatedCart = products.filter(
      (item) => item.product.id !== productId,
    );

    dispatch(removeProductOfShoppingCart(updatedCart));
  };
};

export const startIncreaseQuantityOfProductInShoppingCart = (productId) => {
  return async (dispatch, getState) => {
    const { products } = getState().shoppingCart;

    const productExists = products.some(
      (item) => item.product.id === productId,
    );

    if (!productExists) {
      throw new Error(`Product ${productId} not found in shopping cart`);
    }

    const updatedCart = products.map((item) =>
      item.product.id === productId
        ? {
            ...item,
            quantity: item.quantity + 1,
            subtotal: item.subtotal + item.product.price,
          }
        : item,
    );

    dispatch(updateProductInShoppingCart(updatedCart));
  };
};

export const startDecreaseQuantityOfProductInShoppingCart = (productId) => {
  return async (dispatch, getState) => {
    const { products } = getState().shoppingCart;
    const product = products.find((item) => item.product.id === productId);
    if (!product) return;

    if (product.quantity <= 1) {
      dispatch(
        removeProductOfShoppingCart(
          products.filter((item) => item.product.id !== productId),
        ),
      );
      return;
    }

    const updatedCart = products.map((item) =>
      item.product.id === productId
        ? {
            ...item,
            quantity: item.quantity - 1,
            subtotal: item.subtotal - item.product.price,
          }
        : item,
    );

    dispatch(updateProductInShoppingCart(updatedCart));
  };
};
export const startClearShoppingCart = () => {
  return async (dispatch) => {
    dispatch(clearShoppingCart());
  };
};

export const startResetShoppingCart = () => {
  return async (dispatch, getState) => {
    const { user } = getState().shoppingCart.buyer;

    const newShoppingCart = {
      shoppingCartId: nanoid(),
      buyer: { user },
      products: [],
      total: 0,
    };

    dispatch(resetShoppingCart(newShoppingCart));
  };
};

export const startSetBuyerInShoppingCart = (buyerInfo) => {
  return async (dispatch) => {
    dispatch(setBuyerInfo(buyerInfo));
  };
};

export const startCreateShoppingCart = (shoppingcart) => {
  return async (dispatch) => {
    try {
      const { data, status } = await createShoppingCartService(shoppingcart);

      if (status === 201) {
        dispatch(createShoppingCart(data));
        toast.success("Pedido confirmado con éxito");
      }

      return { data, status };
    } catch (error) {
      console.error("Error al crear el carrito:", error);
      toast.error("Error al crear el carrito. View reason: " + error.message);
      return { error: error.message };
    }
  };
};

export const startUpdateShoppingCart = (shoppingCart) => {
  return async (dispatch) => {
    const { data } = await updateShoppingCartService(shoppingCart);

    console.log(data);
  };
};

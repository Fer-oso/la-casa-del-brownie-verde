import { useDispatch, useSelector } from "react-redux";
import { store } from "../../store/store";
import { startLoadProducts } from "../../store/products/productThunk";
import { useEffect } from "react";

export const useProducts = () => {
  const dispatch = useDispatch();

  const { products } = useSelector((state) => state.products);

  useEffect(() => {
    const load = async () => {
      if (!products) {
        await dispatch(startLoadProducts());
      }
    };
    load();
  }, [dispatch]);

  const useGetStartLoadProducts = async () => {
    const dispatch = useDispatch();
    const { products, message, error, timestamp } = useSelector(
      (state) => state.products,
    );

    useEffect(() => {
      const load = async () => {
        if (!products) {
          await dispatch(startLoadProducts());
        }
      };
    }, [dispatch]);

    return { products, message, error, timestamp };
  };

  const useGetRelatedProducts = (productName, limit = 3) => {
    const { products } = useSelector((state) => state.products);

    if (!products) {
      return [];
    }

    return products.filter((p) => p.name !== productName).slice(0, limit);
  };

  return {
    useGetStartLoadProducts,
    useGetRelatedProducts,
  };
};

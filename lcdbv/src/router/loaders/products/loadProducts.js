import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  starFindProductByName,
  startLoadProducts,
} from "../../../store/products/productThunk";
import { useNavigate, useParams } from "react-router-dom";
import { store } from "../../../store/store";
import { useProducts } from "../../../hooks/products/useProducts";
import { requireAuth } from "../authGuard";

export const loaderProducts = async () => {
  requireAuth();
  try {
    const { products } = await store.dispatch(startLoadProducts());

    return { products };
  } catch (error) {
    if (error.code === 404) {
      return;
    }

    throw error;
  }
};

export const loaderFindProductByName = async ({ params }) => {
  try {
    const { product, message, timestamp } = await store.dispatch(
      starFindProductByName(params.productName),
    );

    return { product, message, timestamp };
  } catch (error) {
    if (error) {
      if (error.code === 404) {
        return;
      }

      throw error;
    }
  }
};

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  starFindProductByName,
  startLoadProducts,
} from "../../../store/products/productThunk";
import { useNavigate, useParams } from "react-router-dom";
import { store } from "../../../store/store";
import { useProducts } from "../../../hooks/products/useProducts";

export const loaderProducts = async () => {
  const { products } = await store.dispatch(startLoadProducts());

  return { products };
};

export const loaderFindProductByName = async ({ params }) => {
  try {
    const { product, message, timestamp } = await store.dispatch(
      starFindProductByName(params.productName),
    );

    return { product, message, timestamp };
  } catch (error) {
    // No relanzamos: el error viaja como dato del loader, no como excepción
    return { error };
  }
};

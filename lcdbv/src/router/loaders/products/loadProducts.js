import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  starFindProductByName,
  startLoadProducts,
} from "../../../store/products/productThunk";
import { useNavigate, useParams } from "react-router-dom";
import store from "../../../store/store";
import { useProducts } from "../../../hooks/products/useProducts";

export const loaderProducts = async () => {
  const { products, message } = await store.dispatch(startLoadProducts());

  return { products, message };
};

export const loaderFindProductByName = async ({ params }) => {
  const { product, message } = await store.dispatch(
    starFindProductByName(params.productName),
  );

  return { product, message };
};

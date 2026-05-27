import axios from "axios";
import { useEffect, useState } from "react";
import { IProduct } from "../types";

const URL_API = "https://fakestoreapi.com/products";

export const useProducts = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  useEffect(() => {
    const loadData = async () => {
      await axios
        .get(URL_API)
        .then((response) => {
          const { data } = response;
          setProducts(data);
          console.log(data);
        })
        .catch((e) => console.log(e));
    };
    loadData();
  }, []);

  return { products, setProducts };
};

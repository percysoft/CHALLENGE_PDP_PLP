import axios from "axios";
import { useEffect, useState } from "react";
import { IProduct } from "../types";
import { URL_API } from "@/app/constants";

export const useProducts = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await axios
        .get(URL_API)
        .then((response) => {
          const { data } = response;
          setProducts(data);
          console.log(data);
        })
        .catch((e) => setIsError(true))
        .finally(() => {
          setLoading(false);
        });
    };
    loadData();
  }, []);

  return { products, setProducts, loading, isError };
};

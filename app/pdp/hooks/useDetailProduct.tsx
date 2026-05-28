"use client";

import { URL_API } from "@/app/constants";
import { IProduct } from "@/app/plp/types";
import axios from "axios";
import { useEffect, useState } from "react";

export const useDetailProduct = (id: string) => {
  const [productDetail, setProductDetial] = useState<IProduct>();
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadData = async () => {
      setLoading(true);

      try {
        const response = await axios.get(`${URL_API}/${id}`);
        const { data } = response;
        setProductDetial(data);
        setLoading(false);
      } catch (e) {
        console.log(e);
        setIsError(true);
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  return { productDetail, setProductDetial, loading };
};

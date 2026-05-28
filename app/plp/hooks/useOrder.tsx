import { useEffect, useState } from "react";
import { IProduct } from "../types";

export const useOrder = (
  products: IProduct[],
  setProducts: (value: IProduct[]) => void,
) => {
  const [stateSelect, setStateSelect] = useState("PriceMin");

  const sortPriceAscDesc = () => {
    const newData = [...products].sort((a, b) => a.price - b.price);

    setProducts(newData);
  };

  const sortPriceDescAsc = () => {
    const newData = [...products].sort((a, b) => b.price - a.price);

    setProducts(newData);
  };

  const sortRatingAscDesc = () => {
    const newData = [...products].sort((a, b) => a.rating.rate - b.rating.rate);

    setProducts(newData);
  };

  const sortRatingDescAsc = () => {
    const newData = [...products].sort((a, b) => b.rating.rate - a.rating.rate);
    setProducts(newData);
  };

  const handleOrder = (value: string) => {
    setStateSelect(value);

    if (value === "PriceMin") {
      sortPriceAscDesc();
    } else if (value === "PriceMaj") {
      sortPriceDescAsc();
    } else if (value === "RatingMin") {
      sortRatingAscDesc();
    } else if (value === "RatingMaj") {
      sortRatingDescAsc();
    }
  };

  useEffect(() => {
    if (!products.length) return;

    sortPriceAscDesc();
  }, []);

  return { stateSelect, handleOrder };
};

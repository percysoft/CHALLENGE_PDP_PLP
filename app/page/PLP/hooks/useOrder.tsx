import { useEffect, useState } from "react";
import { IProduct } from "../types";

export const useOrder = (
  products: IProduct[],
  setProducts: (value: IProduct[]) => void,
) => {
  const [stateSelect, setStateSelect] = useState("PriceMin");
  const sortPriceAscDesc = () => {
    const newData = products.sort((a, b) => a.price - b.price);

    console.log(newData, "getGroupBy");
  };

  const sortPriceDescAsc = () => {};

  const sortRatingAscDesc = () => {};

  const sortRatingDescAsc = () => {};

  useEffect(() => {
    if (stateSelect == "PriceMin") {
      sortPriceAscDesc();
    } else if (stateSelect == "PriceMaj") {
      sortPriceDescAsc();
    } else if (stateSelect == "RatingMin") {
      sortRatingAscDesc();
    } else if (stateSelect == "RatingMaj") {
      sortRatingDescAsc();
    }
  }, [stateSelect]);

  return { stateSelect, setStateSelect };
};

"use client";
import { useEffect, useState } from "react";
import { CardComponent } from "../components/card";
import { useProducts } from "./hooks/useProducts";
import { useOrder } from "./hooks/useOrder";
import { SelectComponent } from "../components/select";

export const PLPPage = () => {
  const { products, setProducts } = useProducts();
  const { stateSelect, setStateSelect } = useOrder(products, setProducts);

  return (
    <div>
      <SelectComponent setStateSelect={setStateSelect} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr  1fr",
          columnGap: "3rem",
        }}
      >
        {products.map((item, index) => {
          return (
            <CardComponent
              key={index}
              image={item.image}
              category={item.category}
              title={item.title}
              price={item.price}
              rating={item.rating}
            />
          );
        })}
      </div>
    </div>
  );
};

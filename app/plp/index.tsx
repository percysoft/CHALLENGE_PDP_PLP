"use client";
import { CardComponent } from "../presentation/components/card";
import { useProducts } from "./hooks/useProducts";
import { useOrder } from "./hooks/useOrder";
import { SelectComponent } from "../presentation/components/select";
import { useRouter } from "next/navigation";
import { CircularProgress } from "@mui/material";

export const PLPPage = () => {
  const { products, setProducts, loading, isError } = useProducts();
  const { handleOrder } = useOrder(products, setProducts);
  const router = useRouter();

  if (loading) {
    return (
      <div className="w-full h-[100vh] flex justify-center items-center">
        <CircularProgress aria-label="Loading…" />
      </div>
    );
  }

  if (isError) {
    return <div> Hay un error en la pagina</div>;
  }
  return (
    <div>
      <SelectComponent setStateSelect={handleOrder} />
      <div className="grid grid-cols-4 gap-x-12">
        {products.map((item, index) => {
          return (
            <CardComponent
              onClick={() => router.push(`/pdp/${item.id}`)}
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

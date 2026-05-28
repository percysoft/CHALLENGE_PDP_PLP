"use client";

import { useParams } from "next/navigation";
import { useDetailProduct } from "../hooks/useDetailProduct";
import { Button, CircularProgress } from "@mui/material";

export default function PDPPage() {
  const params = useParams();

  const { productDetail, loading, isError } = useDetailProduct(params.id);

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
    <div className="flex flex-row m-auto w-full gap-4">
      <img className="w-[20%]" src={productDetail?.image} width={200} />
      <div className="w-[40%] flex flex-col justify-between">
        <div className="flex gap-1 flex-col">
          <h2>{productDetail?.category}</h2>
          <h1 className="text-4xl">{productDetail?.title}</h1>
          <span>S/. {productDetail?.price}</span>
          <p className="text-xl">S/. {productDetail?.description}</p>
        </div>
        <div className="flex gap-1.5">
          <Button variant="contained">Add to cart</Button>
          <Button variant="contained">Back to products</Button>
        </div>
      </div>
    </div>
  );
}

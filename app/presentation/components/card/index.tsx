import { IProduct } from "../../../plp/types";

interface ICardComponent extends IProduct {
  onClick?: () => void;
}

export const CardComponent = ({
  image,
  title,
  rating,
  price,
  category,
  onClick,
}: ICardComponent) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col p-2 m-5 justify-center items-center cursor-pointer"
      style={{
        background: "white",
        borderRadius: 10,
        width: "auto",
      }}
    >
      <img src={String(image)} style={{ width: 80, height: 80 }} />
      <div className="flex flex-row">
        <span className="text-black text-[10px]">{rating.count} /</span>
        <span className="text-black text-[10px]">{rating.rate}</span>
      </div>
      <span className="text-black text-center font-bold text-xl">{title}</span>
      <span className="text-black">{category}</span>
      <span className="text-red-500 font-bold">S/. {price}</span>
    </div>
  );
};

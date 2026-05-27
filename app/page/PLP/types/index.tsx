export interface IProduct {
  title: string;
  price: number;
  image: string;
  category: string;
  rating: {
    count: number;
    rate: number;
  };
}

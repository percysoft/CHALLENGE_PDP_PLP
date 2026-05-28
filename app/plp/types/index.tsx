export interface IProduct {
  id?: string;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: {
    count: number;
    rate: number;
  };
  description?: string;
}

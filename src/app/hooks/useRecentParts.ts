import { useState } from "react";
import { Product } from "../../lib/types/product";

const KEY = "recentParts";
const MAX = 8;

const readParts = (): Product[] => {
  const partsJson: string | null = localStorage.getItem(KEY);
  return partsJson ? JSON.parse(partsJson) : [];
};

const useRecentParts = () => {
  const [recentParts, setRecentParts] = useState<Product[]>(readParts);

  // oxirgi ochilgan qism ro'yxat boshiga qo'yiladi, takrorlar olib tashlanadi
  const addRecentPart = (product: Product) => {
    const list = [
      product,
      ...readParts().filter((ele) => ele._id !== product._id),
    ].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(list));
    setRecentParts(list);
  };

  return { recentParts, addRecentPart };
};

export default useRecentParts;

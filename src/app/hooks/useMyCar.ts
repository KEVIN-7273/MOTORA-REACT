import { useEffect, useState } from "react";
import { Vehicle } from "../../lib/types/vehicle";

const KEY = "myCar";
const EVENT = "mycar-change";

const readCar = (): Vehicle | null => {
  const carJson: string | null = localStorage.getItem(KEY);
  return carJson ? JSON.parse(carJson) : null;
};

// tanlangan mashina navbar, bosh sahifa va mahsulotlar sahifasida bir xil ko'rinishi uchun
const useMyCar = () => {
  const [myCar, setMyCar] = useState<Vehicle | null>(readCar);

  useEffect(() => {
    const update = () => setMyCar(readCar());
    window.addEventListener(EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  const saveMyCar = (car: Vehicle | null) => {
    if (car) localStorage.setItem(KEY, JSON.stringify(car));
    else localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  };

  return { myCar, saveMyCar };
};

export default useMyCar;

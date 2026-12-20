import React from "react";
import OrderBox from "./OrderBox";

const items = [
  { name: "Shock absorber", partNumber: "54651-L1000", price: 89, quantity: 2 },
];

export default function FinishedOrders() {
  return <OrderBox items={items} delivery={0} />;
}

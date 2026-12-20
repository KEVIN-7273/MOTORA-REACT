import React from "react";
import { Button } from "@mui/material";
import OrderBox from "./OrderBox";

const items = [
  { name: "Front brake pads", partNumber: "58101-L1A00", price: 42, quantity: 1 },
  { name: "Oil filter", partNumber: "W 811/80", price: 9, quantity: 2 },
];

export default function PausedOrders() {
  return (
    <OrderBox items={items} delivery={5}>
      <Button variant="outlined" color="error" className="order-button">
        Cancel
      </Button>
      <Button variant="contained" className="order-button">
        Payment
      </Button>
    </OrderBox>
  );
}

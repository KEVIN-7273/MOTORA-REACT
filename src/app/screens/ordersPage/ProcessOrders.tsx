import React from "react";
import { Box, Button } from "@mui/material";
import OrderBox from "./OrderBox";

const items = [
  { name: "Spark plug set", partNumber: "LZKR6AI-11", price: 36, quantity: 1 },
];

export default function ProcessOrders() {
  return (
    <OrderBox items={items} delivery={5}>
      <Box className="order-date">2026-12-18</Box>
      <Button variant="contained" color="success" className="order-button">
        Verify to fulfil
      </Button>
    </OrderBox>
  );
}

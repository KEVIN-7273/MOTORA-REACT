import React from "react";
import { Box, Stack } from "@mui/material";

export interface SampleItem {
  name: string;
  partNumber: string;
  price: number;
  quantity: number;
}

interface OrderBoxProps {
  items: SampleItem[];
  delivery: number;
  children?: React.ReactNode;
}

export default function OrderBox(props: OrderBoxProps) {
  const { items, delivery, children } = props;
  const itemsPrice = items.reduce((a, item) => a + item.price * item.quantity, 0);

  return (
    <Box className="order-main-box">
      <Box className="order-box-scroll">
        {items.map((item) => (
          <Stack key={item.partNumber} className="orders-name-price">
            <img src="/img/part-placeholder.svg" className="order-dish-img" alt="" />
            <Box className="title-dish">
              <Box>{item.name}</Box>
              <span>{item.partNumber}</span>
            </Box>
            <Stack className="price-box">
              <p>${item.price}</p>
              <span>x {item.quantity}</span>
              <p className="item-total">${item.price * item.quantity}</p>
            </Stack>
          </Stack>
        ))}
      </Box>

      <Stack className="total-price-box">
        <Stack className="box-total">
          <p>Product price</p>
          <p>${itemsPrice}</p>
          <span>+</span>
          <p>Delivery</p>
          <p>${delivery}</p>
          <span>=</span>
          <p>Total</p>
          <p className="total-sum">${itemsPrice + delivery}</p>
        </Stack>
        <Stack className="order-buttons">{children}</Stack>
      </Stack>
    </Box>
  );
}

import React from "react";
import { Box, Stack } from "@mui/material";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

interface OrderBoxProps {
  order: Order;
  children?: React.ReactNode;
}

export default function OrderBox(props: OrderBoxProps) {
  const { order, children } = props;
  const itemsPrice = order.orderTotal - order.orderDelivery;

  return (
    <Box className="order-main-box">
      <Box className="order-box-scroll">
        {order.orderItems.map((item: OrderItem) => {
          const product = order.productData.find(
            (ele: Product) => item.productId === ele._id
          );
          if (!product) return null;
          const imagePath = product.productImages?.[0]
            ? `${serverApi}/${product.productImages[0]}`
            : "/img/part-placeholder.svg";
          return (
            <Stack key={item._id} className="orders-name-price">
              <img src={imagePath} className="order-dish-img" alt="" />
              <Box className="title-dish">
                <Box>{product.productName}</Box>
                <span>
                  {product.productBrand} · {product.productPartNumber}
                </span>
              </Box>
              <Stack className="price-box">
                <p>${item.itemPrice}</p>
                <span>x {item.itemQuantity}</span>
                <p className="item-total">
                  ${item.itemPrice * item.itemQuantity}
                </p>
              </Stack>
            </Stack>
          );
        })}
      </Box>

      <Stack className="total-price-box">
        <Stack className="box-total">
          <p>Product price</p>
          <p>${itemsPrice}</p>
          <span>+</span>
          <p>Delivery</p>
          <p>${order.orderDelivery}</p>
          <span>=</span>
          <p>Total</p>
          <p className="total-sum">${order.orderTotal}</p>
        </Stack>
        <Stack className="order-buttons">{children}</Stack>
      </Stack>
    </Box>
  );
}

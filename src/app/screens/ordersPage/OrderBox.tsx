import React from "react";
import moment from "moment";
import { Box, Stack, Step, StepLabel, Stepper } from "@mui/material";
import { motion } from "framer-motion";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { serverApi } from "../../../lib/config";

const steps = ["Ordered", "Paid", "Delivered"];
const activeStep: Record<string, number> = {
  [OrderStatus.PAUSE]: 1,
  [OrderStatus.PROCESS]: 2,
  [OrderStatus.FINISH]: 3,
};

interface OrderBoxProps {
  order: Order;
  index: number;
  children?: React.ReactNode;
}

export default function OrderBox(props: OrderBoxProps) {
  const { order, index, children } = props;
  const itemsPrice = order.orderTotal - order.orderDelivery;

  return (
    <motion.div
      className="order-main-box"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <Stack className="order-head">
        <Box>
          <Box className="order-number">
            Order #{order._id.slice(-6).toUpperCase()}
          </Box>
          <Box className="order-date">
            {moment(order.createdAt).format("MMM D, YYYY · HH:mm")}
          </Box>
        </Box>
        <span className={`order-status ${order.orderStatus.toLowerCase()}`}>
          {order.orderStatus === OrderStatus.PAUSE
            ? "Waiting for payment"
            : order.orderStatus === OrderStatus.PROCESS
            ? "On the way"
            : "Delivered"}
        </span>
      </Stack>

      <Stepper
        activeStep={activeStep[order.orderStatus]}
        alternativeLabel
        className="order-stepper"
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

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
          <p>Products ${itemsPrice}</p>
          <span>+</span>
          <p>Delivery {order.orderDelivery ? `$${order.orderDelivery}` : "free"}</p>
          <span>=</span>
          <p className="total-sum">${order.orderTotal}</p>
        </Stack>
        <Stack className="order-buttons">{children}</Stack>
      </Stack>
    </motion.div>
  );
}

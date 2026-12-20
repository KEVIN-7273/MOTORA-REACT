import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Stack } from "@mui/material";
import OrderBox from "./OrderBox";
import { retrieveFinishedOrders } from "./selector";
import { Order } from "../../../lib/types/order";

/** REDUX SLICE & SELECTOR **/
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <Stack className="order-list">
      {finishedOrders.length !== 0 ? (
        finishedOrders.map((order: Order) => (
          <OrderBox key={order._id} order={order}>
            <Box className="order-date">
              Finished: {new Date(order.updatedAt).toLocaleDateString()}
            </Box>
          </OrderBox>
        ))
      ) : (
        <Box className="no-data">No finished orders!</Box>
      )}
    </Stack>
  );
}

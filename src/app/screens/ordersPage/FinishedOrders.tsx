import React from "react";
import moment from "moment";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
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
        finishedOrders.map((order: Order, index: number) => (
          <OrderBox key={order._id} order={order} index={index}>
            <Box className="order-date">
              Delivered {moment(order.updatedAt).fromNow()}
            </Box>
          </OrderBox>
        ))
      ) : (
        <Stack className="empty-state">
          <Inventory2OutlinedIcon />
          <Box className="empty-title">No delivered orders yet</Box>
          <Link to="/products">
            <Button variant="contained">Browse parts</Button>
          </Link>
        </Stack>
      )}
    </Stack>
  );
}

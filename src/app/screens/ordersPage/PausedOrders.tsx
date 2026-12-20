import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import OrderBox from "./OrderBox";
import { retrievePausedOrders } from "./selector";
import { Order } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";

/** REDUX SLICE & SELECTOR **/
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders })
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /** HANDLERS **/
  const deleteOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.currentTarget.value;
      const confirmation = window.confirm("Do you want to cancel this order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder({ orderId, orderStatus: OrderStatus.DELETE });
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const processOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.currentTarget.value;
      const confirmation = window.confirm("Do you want to pay for this order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder({ orderId, orderStatus: OrderStatus.PROCESS });

        // to'lovdan keyin ball oshadi, member ma'lumoti yangilanadi
        const member = new MemberService();
        setAuthMember(await member.getMemberDetail());

        setValue("2");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Stack className="order-list">
      {pausedOrders.length !== 0 ? (
        pausedOrders.map((order: Order, index: number) => (
          <OrderBox key={order._id} order={order} index={index}>
            <Button
              value={order._id}
              variant="outlined"
              color="error"
              className="order-button"
              onClick={deleteOrderHandler}
            >
              Cancel
            </Button>
            <Button
              value={order._id}
              variant="contained"
              className="order-button"
              onClick={processOrderHandler}
            >
              Payment
            </Button>
          </OrderBox>
        ))
      ) : (
        <Stack className="empty-state">
          <HourglassEmptyIcon />
          <Box className="empty-title">No paused orders</Box>
          <Link to="/products">
            <Button variant="contained">Browse parts</Button>
          </Link>
        </Stack>
      )}
    </Stack>
  );
}

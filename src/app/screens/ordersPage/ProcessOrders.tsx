import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Button, Stack } from "@mui/material";
import OrderBox from "./OrderBox";
import { retrieveProcessOrders } from "./selector";
import { Order } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

/** REDUX SLICE & SELECTOR **/
const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders })
);

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /** HANDLERS **/
  const finishOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.currentTarget.value;
      const confirmation = window.confirm("Have you received your order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder({ orderId, orderStatus: OrderStatus.FINISH });
        setValue("3");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Stack className="order-list">
      {processOrders.length !== 0 ? (
        processOrders.map((order: Order) => (
          <OrderBox key={order._id} order={order}>
            <Box className="order-date">
              {new Date(order.updatedAt).toLocaleDateString()}
            </Box>
            <Button
              value={order._id}
              variant="contained"
              color="success"
              className="order-button"
              onClick={finishOrderHandler}
            >
              Verify to fulfil
            </Button>
          </OrderBox>
        ))
      ) : (
        <Box className="no-data">No orders in process!</Box>
      )}
    </Stack>
  );
}

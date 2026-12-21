import React, { SyntheticEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { Redirect } from "react-router-dom";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import {
  retrieveFinishedOrders,
  retrievePausedOrders,
  retrieveProcessOrders,
} from "./selector";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import "../../../css/order.css";
import usePageTitle from "../../hooks/usePageTitle";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

const ordersRetriever = createSelector(
  retrievePausedOrders,
  retrieveProcessOrders,
  retrieveFinishedOrders,
  (pausedOrders, processOrders, finishedOrders) => ({
    pausedOrders,
    processOrders,
    finishedOrders,
  })
);

export default function OrdersPage() {
  usePageTitle("My orders");
  const { orderBuilder, authMember } = useGlobals();
  const { setPausedOrders, setProcessOrders, setFinishedOrders } =
    actionDispatch(useDispatch());
  const { pausedOrders, processOrders, finishedOrders } =
    useSelector(ordersRetriever);
  const [value, setValue] = useState("1");
  const [orderInquiry] = useState<Omit<OrderInquiry, "orderStatus">>({
    page: 1,
    limit: 10,
  });

  useEffect(() => {
    if (!authMember) return;
    const order = new OrderService();

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => setPausedOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => setProcessOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => setFinishedOrders(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderInquiry, orderBuilder]);

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  if (!authMember) return <Redirect to="/" />;

  return (
    <div className="order-page">
      <Box className="products-banner">
        <Container>
          <Box className="page-title">My orders</Box>
          <Box className="page-subtitle">
            Pay for paused orders and confirm when your parts arrive.
          </Box>
        </Container>
      </Box>
      <Container className="order-container">
        <Stack className="order-left">
          <Box className="order-nav-frame">
            <Tabs value={value} onChange={handleChange} variant="fullWidth">
              <Tab label={`Paused (${pausedOrders.length})`} value="1" />
              <Tab label={`On the way (${processOrders.length})`} value="2" />
              <Tab label={`Delivered (${finishedOrders.length})`} value="3" />
            </Tabs>
          </Box>

          <Stack className="order-main-content">
            {value === "1" && <PausedOrders setValue={setValue} />}
            {value === "2" && <ProcessOrders setValue={setValue} />}
            {value === "3" && <FinishedOrders />}
          </Stack>
        </Stack>

        <Stack className="order-right">
          <Box className="order-info-box">
            <img
              src={
                authMember.memberImage
                  ? `${serverApi}/${authMember.memberImage}`
                  : "/icons/default-user.svg"
              }
              className="order-user-avatar"
              alt="user"
            />
            <Box className="order-user-name">{authMember.memberNick}</Box>
            <Box className="order-user-type">{authMember.memberType}</Box>
            <Stack className="order-user-stats">
              <Box>
                <b>{authMember.memberPoints}</b>
                <span>points</span>
              </Box>
              <Box>
                <b>{pausedOrders.length + processOrders.length}</b>
                <span>active</span>
              </Box>
              <Box>
                <b>{finishedOrders.length}</b>
                <span>delivered</span>
              </Box>
            </Stack>
            <Box className="order-user-address">
              <LocationOnOutlinedIcon fontSize="small" />
              <span>
                {authMember.memberAddress
                  ? authMember.memberAddress
                  : "No address"}
              </span>
            </Box>
          </Box>

          <Box className="order-info-box delivery-box">
            <Box className="delivery-title">Delivery</Box>
            <Box className="delivery-text">
              $5 for orders under $100. Free delivery for $100 and more.
            </Box>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}

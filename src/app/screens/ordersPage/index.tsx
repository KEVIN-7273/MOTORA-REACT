import React, { SyntheticEvent, useState } from "react";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import "../../../css/order.css";

export default function OrdersPage() {
  const [value, setValue] = useState("1");

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack className="order-left">
          <Box className="page-title">My orders</Box>
          <Box className="order-nav-frame">
            <Tabs value={value} onChange={handleChange}>
              <Tab label="Paused" value="1" />
              <Tab label="Process" value="2" />
              <Tab label="Finished" value="3" />
            </Tabs>
          </Box>

          <Stack className="order-main-content">
            {value === "1" && <PausedOrders />}
            {value === "2" && <ProcessOrders />}
            {value === "3" && <FinishedOrders />}
          </Stack>
        </Stack>

        <Stack className="order-right">
          <Box className="order-info-box">
            <img
              src="/icons/default-user.svg"
              className="order-user-avatar"
              alt="user"
            />
            <Box className="order-user-name">minsu</Box>
            <Box className="order-user-type">USER</Box>
            <Box className="order-user-address">
              <LocationOnOutlinedIcon fontSize="small" />
              <span>Seoul, Gangnam-gu</span>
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

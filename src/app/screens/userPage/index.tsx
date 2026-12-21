import React, { useEffect, useState } from "react";
import { Redirect } from "react-router-dom";
import moment from "moment";
import { Box, Container, Stack } from "@mui/material";
import { motion } from "framer-motion";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import "../../../css/userPage.css";
import usePageTitle from "../../hooks/usePageTitle";

export default function UserPage() {
  usePageTitle("My page");
  const { authMember, orderBuilder } = useGlobals();
  const [counts, setCounts] = useState({ active: 0, finished: 0 });

  useEffect(() => {
    if (!authMember) return;
    const order = new OrderService();
    const inquiry = { page: 1, limit: 100 };
    Promise.all([
      order.getMyOrders({ ...inquiry, orderStatus: OrderStatus.PAUSE }),
      order.getMyOrders({ ...inquiry, orderStatus: OrderStatus.PROCESS }),
      order.getMyOrders({ ...inquiry, orderStatus: OrderStatus.FINISH }),
    ])
      .then(([paused, process, finished]) =>
        setCounts({
          active: paused.length + process.length,
          finished: finished.length,
        })
      )
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderBuilder]);

  if (!authMember) return <Redirect to="/" />;

  const stats = [
    { icon: <StarOutlineIcon />, value: authMember.memberPoints, label: "Points" },
    { icon: <LocalShippingOutlinedIcon />, value: counts.active, label: "Active orders" },
    { icon: <Inventory2OutlinedIcon />, value: counts.finished, label: "Delivered" },
  ];

  return (
    <div className="user-page">
      <Container>
        <Box className="profile-cover">
          <Box className="cover-shape" />
        </Box>
        <Stack className="profile-head">
          <img
            src={
              authMember.memberImage
                ? `${serverApi}/${authMember.memberImage}`
                : "/icons/default-user.svg"
            }
            className="profile-avatar"
            alt="user"
          />
          <Box className="profile-name-box">
            <Box className="profile-name">{authMember.memberNick}</Box>
            <Stack className="profile-meta">
              <span className="order-user-type">{authMember.memberType}</span>
              <span>
                <CalendarMonthOutlinedIcon fontSize="small" /> Member since{" "}
                {moment(authMember.createdAt).format("MMMM YYYY")}
              </span>
            </Stack>
          </Box>
        </Stack>

        <Stack className="profile-stats">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="profile-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Box className="stat-icon">{stat.icon}</Box>
              <Box>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </Box>
            </motion.div>
          ))}
        </Stack>

        <Stack className="my-page-frame">
          <Stack className="my-page-left">
            <Box className="menu-content">
              <Box className="menu-title">Modify member details</Box>
              <Settings />
            </Box>
          </Stack>

          <Stack className="my-page-right">
            <Box className="order-info-box">
              <Box className="menu-title">Contact info</Box>
              <Stack className="user-info-list">
                <span>
                  <PhoneOutlinedIcon fontSize="small" />
                  {authMember.memberPhone ? authMember.memberPhone : "no phone"}
                </span>
                <span>
                  <LocationOnOutlinedIcon fontSize="small" />
                  {authMember.memberAddress
                    ? authMember.memberAddress
                    : "no address"}
                </span>
              </Stack>
              <Box className="user-desc">
                {authMember.memberDesc
                  ? authMember.memberDesc
                  : "No description"}
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}

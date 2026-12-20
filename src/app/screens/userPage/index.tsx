import React from "react";
import { Box, Container, Stack } from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import { Settings } from "./Settings";
import "../../../css/userPage.css";

export default function UserPage() {
  return (
    <div className="user-page">
      <Container>
        <Stack className="my-page-frame">
          <Stack className="my-page-left">
            <Box className="page-title">Modify member details</Box>
            <Box className="menu-content">
              <Settings />
            </Box>
          </Stack>

          <Stack className="my-page-right">
            <Box className="order-info-box">
              <img
                src="/icons/default-user.svg"
                className="order-user-avatar"
                alt="user"
              />
              <Box className="order-user-name">minsu</Box>
              <Box className="order-user-type">USER</Box>
              <Stack className="user-info-list">
                <span>
                  <PhoneOutlinedIcon fontSize="small" /> no phone
                </span>
                <span>
                  <LocationOnOutlinedIcon fontSize="small" /> Seoul, Gangnam-gu
                </span>
                <span>
                  <StarOutlineIcon fontSize="small" /> 3 points
                </span>
              </Stack>
              <Box className="user-desc">No description</Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}

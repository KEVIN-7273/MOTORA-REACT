import React from "react";
import { Box, Container, Stack } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";

const infos = [
  { icon: <DirectionsCarOutlinedIcon />, title: "Korean cars only", text: "Hyundai, Kia, Genesis, KGM" },
  { icon: <VerifiedOutlinedIcon />, title: "Checked parts", text: "Original and OEM quality" },
  { icon: <LocalShippingOutlinedIcon />, title: "Free delivery", text: "For orders from $100" },
  { icon: <SupportAgentOutlinedIcon />, title: "Help with choice", text: "We find the right part" },
];

export default function StoreInfo() {
  return (
    <div className="store-info-frame">
      <Container>
        <Stack className="info-boxes">
          {infos.map((info) => (
            <Stack key={info.title} className="info-box">
              <Box className="info-icon">{info.icon}</Box>
              <Box className="info-title">{info.title}</Box>
              <Box className="info-text">{info.text}</Box>
            </Stack>
          ))}
        </Stack>
      </Container>
    </div>
  );
}

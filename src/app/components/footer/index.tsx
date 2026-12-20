import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";

const brands = ["Hyundai", "Kia", "Genesis", "KGM", "Chevrolet", "Renault Korea"];

export default function Footer() {
  const authMember = null;

  return (
    <div className="footer">
      <Container>
        <Stack className="footer-top">
          <Stack className="footer-about">
            <Box className="footer-brand">
              <img src="/icons/favicon.svg" alt="MOTORA" />
              MOTORA
            </Box>
            <Box className="footer-desc">
              Online store of spare parts for Korean cars. We check every part
              and deliver it to your door.
            </Box>
            <Stack className="brand-chips">
              {brands.map((brand) => (
                <span key={brand} className="brand-chip">
                  {brand}
                </span>
              ))}
            </Stack>
          </Stack>

          <Stack className="footer-links">
            <Box className="footer-title">Pages</Box>
            <Link to="/">Home</Link>
            <Link to="/products">Parts</Link>
            {authMember ? <Link to="/orders">Orders</Link> : null}
            <Link to="/help">Help</Link>
          </Stack>

          <Stack className="footer-links">
            <Box className="footer-title">Contact</Box>
            <Box className="contact-line">
              <PlaceOutlinedIcon fontSize="small" /> Seoul, South Korea
            </Box>
            <Box className="contact-line">
              <PhoneOutlinedIcon fontSize="small" /> +82 10 0000 0000
            </Box>
            <Box className="contact-line">
              <MailOutlineOutlinedIcon fontSize="small" /> help@motora.shop
            </Box>
          </Stack>
        </Stack>

        <Box className="footer-bottom">
          © 2026 MOTORA. All rights reserved.
        </Box>
      </Container>
    </div>
  );
}

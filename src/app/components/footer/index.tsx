import React from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import Reveal from "../reveal";
import { useGlobals } from "../../hooks/useGlobals";
import { ProductCategory } from "../../../lib/enums/product.enum";

const brands = ["Hyundai", "Kia", "Genesis", "KGM", "Chevrolet", "Renault Korea"];

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <footer className="footer">
      <Container>
        <Reveal>
          <Stack className="footer-cta">
            <Box className="cta-icon">
              <SupportAgentOutlinedIcon />
            </Box>
            <Box className="cta-text">
              <b>Can not find the right part?</b>
              <span>Send us your car model and VIN, we will find it for you.</span>
            </Box>
            <Link to="/help#contact">
              <Button variant="contained" className="cta-button">
                Contact us
              </Button>
            </Link>
          </Stack>
        </Reveal>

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
            {authMember && <Link to="/orders">My orders</Link>}
            {authMember && <Link to="/member-page">My page</Link>}
            <Link to="/help">Help</Link>
          </Stack>

          <Stack className="footer-links">
            <Box className="footer-title">Categories</Box>
            {[
              ProductCategory.ENGINE,
              ProductCategory.BRAKE,
              ProductCategory.SUSPENSION,
              ProductCategory.FILTER,
              ProductCategory.ELECTRICAL,
            ].map((category) => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="capitalize"
              >
                {category.toLowerCase()}
              </Link>
            ))}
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
            <Box className="contact-line">
              <AccessTimeIcon fontSize="small" /> Mon–Sat, 9:00–19:00
            </Box>
          </Stack>
        </Stack>

        <Stack className="footer-bottom">
          <span>© 2026 MOTORA. All rights reserved.</span>
          <span>Car and part photos: Wikimedia Commons (CC BY / CC BY-SA)</span>
        </Stack>
      </Container>
    </footer>
  );
}

import React from "react";
import { Box, Button, Container, Rating, Stack } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Reviews from "./Reviews";

const vehicles = ["Hyundai Sonata 2020", "Hyundai Sonata 2021", "Kia K5 2021"];

export default function ChosenProduct() {
  return (
    <div className="chosen-product">
      <Container>
        <Stack className="chosen-frame">
          <Stack className="chosen-gallery">
            <Box className="main-image">
              <img src="/img/part-placeholder.svg" alt="part" />
            </Box>
            <Stack className="thumbs">
              {[1, 2, 3].map((n) => (
                <Box key={n} className={n === 1 ? "thumb active" : "thumb"}>
                  <img src="/img/part-placeholder.svg" alt="" />
                </Box>
              ))}
            </Stack>
          </Stack>

          <Stack className="chosen-info">
            <span className="info-category">BRAKE</span>
            <Box className="info-name">Front brake pads</Box>
            <Box className="info-sub">Mobis · 58101-L1A00</Box>
            <Stack className="info-rating">
              <Rating value={4.8} precision={0.5} readOnly />
              <span>4.8 (12 reviews)</span>
              <span className="views">
                <VisibilityOutlinedIcon fontSize="small" /> 120
              </span>
            </Stack>
            <Box className="info-desc">
              Ceramic front brake pads. Quiet and low dust. Fits the cars
              listed below.
            </Box>

            <Box className="vehicles-title">Fits these cars</Box>
            <Stack className="vehicle-chips">
              {vehicles.map((vehicle) => (
                <span key={vehicle} className="vehicle-chip">
                  {vehicle}
                </span>
              ))}
            </Stack>

            <Stack className="buy-box">
              <Box>
                <Box className="info-price">$42</Box>
                <Box className="info-stock">In stock: 12</Box>
              </Box>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartOutlinedIcon />}
                className="add-button"
              >
                Add to cart
              </Button>
            </Stack>
          </Stack>
        </Stack>

        <Reviews />
      </Container>
    </div>
  );
}

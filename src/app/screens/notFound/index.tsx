import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Box, Button, Container, Stack } from "@mui/material";
import CarRepairOutlinedIcon from "@mui/icons-material/CarRepairOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import NavSearch from "../../components/headers/NavSearch";
import usePageTitle from "../../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <div className="not-found">
      <Container>
        <Stack className="not-found-box">
          <motion.div
            className="not-found-icon"
            initial={{ rotate: -12, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 12 }}
          >
            <CarRepairOutlinedIcon />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Box className="not-found-code">404</Box>
            <Box className="not-found-title">This page is in the garage</Box>
            <p className="not-found-text">
              The page you are looking for does not exist or was moved. Try to
              search for a part or go back home.
            </p>
            <NavSearch className="not-found-search" />
            <Stack className="not-found-actions">
              <Link to="/">
                <Button variant="contained" startIcon={<HomeOutlinedIcon />}>
                  Back home
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="outlined">Browse parts</Button>
              </Link>
            </Stack>
          </motion.div>
        </Stack>
      </Container>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Box, Button, Stack } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { terms } from "../../../lib/data/terms";

const icons = [
  <PersonOutlineIcon />,
  <FactCheckOutlinedIcon />,
  <LocalShippingOutlinedIcon />,
  <RateReviewOutlinedIcon />,
  <BlockOutlinedIcon />,
];

export default function Rules() {
  return (
    <Stack className="rules-section">
      <Box className="rules-grid">
        {terms.map((term, index) => (
          <motion.div
            key={term.title}
            className="rule-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
          >
            <Box className="rule-top">
              <Box className="rule-icon">{icons[index % icons.length]}</Box>
              <span className="rule-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Box>
            <Box className="rule-title">{term.title}</Box>
            <p>{term.text}</p>
          </motion.div>
        ))}
        <motion.div
          className="rule-card rule-help"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: terms.length * 0.06 }}
        >
          <Box className="rule-title">Still have questions?</Box>
          <p>Our team will explain any rule and help with your order.</p>
          <Link to="/help#contact">
            <Button variant="contained" endIcon={<ArrowForwardIcon />}>
              Contact us
            </Button>
          </Link>
        </motion.div>
      </Box>
      <Box className="rules-note">
        <InfoOutlinedIcon fontSize="small" />
        By making an order you agree with these rules.
      </Box>
    </Stack>
  );
}

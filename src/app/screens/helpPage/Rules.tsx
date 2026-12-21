import React from "react";
import { motion } from "framer-motion";
import { Box, Stack } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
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
      </Box>
      <Box className="rules-note">
        <InfoOutlinedIcon fontSize="small" />
        By making an order you agree with these rules.
      </Box>
    </Stack>
  );
}

import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { motion } from "framer-motion";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import Reveal from "../../components/reveal";

const features = [
  {
    icon: <DirectionsCarOutlinedIcon />,
    title: "Only parts that fit",
    text: "Choose your car once and we show only compatible parts.",
  },
  {
    icon: <VerifiedOutlinedIcon />,
    title: "Checked quality",
    text: "Original Mobis parts and trusted brands like Bosch and Mando.",
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Fast delivery",
    text: "$5 delivery, and free delivery for orders from $100.",
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Help with choice",
    text: "Not sure what you need? Call us and we find the right part.",
  },
];

export default function WhyUs() {
  return (
    <div className="why-frame">
      <Container>
        <Stack className="why-box">
          <Reveal className="why-image">
            <img src="/img/cars/kia-k5.jpg" alt="Kia K5" loading="lazy" />
            <span className="why-credit">
              Kia K5 · Photo: Benespit, CC BY-SA 4.0
            </span>
            <Box className="why-float">
              <b>10 years</b>
              <span>with Korean cars</span>
            </Box>
          </Reveal>

          <Stack className="why-content">
            <Reveal>
              <Box className="why-tag">Why MOTORA</Box>
              <Box className="category-title">
                We know Korean cars from the inside
              </Box>
              <Box className="section-sub">
                Our team worked in Hyundai and Kia service centers. That is why
                we keep only the parts that really work.
              </Box>
            </Reveal>
            <Stack className="why-list">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="why-item"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Box className="why-icon">{feature.icon}</Box>
                  <Box>
                    <Box className="why-title">{feature.title}</Box>
                    <Box className="why-text">{feature.text}</Box>
                  </Box>
                </motion.div>
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}

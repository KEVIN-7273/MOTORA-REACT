import React from "react";
import { Box, Container, Stack } from "@mui/material";
import CountUp from "react-countup";
import Reveal from "../../components/reveal";

const stats = [
  { end: 1200, suffix: "+", label: "Spare parts" },
  { end: 6, suffix: "", label: "Korean brands" },
  { end: 3500, suffix: "+", label: "Delivered orders" },
  { end: 4.8, suffix: "", label: "Average rating", decimals: 1 },
];

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Reveal>
          <Stack className="static-box">
            {stats.map((stat) => (
              <Box key={stat.label} className="static-item">
                <Box className="static-number">
                  <CountUp
                    end={stat.end}
                    decimals={stat.decimals ?? 0}
                    duration={2.2}
                    separator=","
                    suffix={stat.suffix}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </Box>
                <Box className="static-label">{stat.label}</Box>
              </Box>
            ))}
          </Stack>
        </Reveal>
      </Container>
    </div>
  );
}

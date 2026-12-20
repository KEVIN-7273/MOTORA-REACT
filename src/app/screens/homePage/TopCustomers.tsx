import React from "react";
import { Box, Container, Stack } from "@mui/material";

const topCustomers = [
  { nick: "minsu", points: 12 },
  { nick: "jihoon", points: 9 },
  { nick: "sora", points: 7 },
  { nick: "daniel", points: 5 },
];

export default function TopCustomers() {
  return (
    <div className="top-customers-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">Top customers</Box>
          <Box className="section-sub">Thank you for choosing MOTORA</Box>
        </Stack>
        <Stack className="customers">
          {topCustomers.map((member, index) => (
            <Stack key={member.nick} className="customer-box">
              <span className="customer-rank">#{index + 1}</span>
              <img src="/icons/default-user.svg" alt={member.nick} />
              <Box className="customer-nick">{member.nick}</Box>
              <Box className="customer-points">{member.points} points</Box>
            </Stack>
          ))}
        </Stack>
      </Container>
    </div>
  );
}

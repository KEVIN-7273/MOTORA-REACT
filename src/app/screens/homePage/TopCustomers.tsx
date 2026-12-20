import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Container, Stack } from "@mui/material";
import { retrieveTopUsers } from "./selector";
import { Member } from "../../../lib/types/member";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR **/
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function TopCustomers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <div className="top-customers-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">Top customers</Box>
          <Box className="section-sub">Thank you for choosing MOTORA</Box>
        </Stack>
        <Stack className="customers">
          {topUsers.length !== 0 ? (
            topUsers.map((member: Member, index: number) => {
              const imagePath = member.memberImage
                ? `${serverApi}/${member.memberImage}`
                : "/icons/default-user.svg";
              return (
                <Stack key={member._id} className="customer-box">
                  <span className="customer-rank">#{index + 1}</span>
                  <img src={imagePath} alt={member.memberNick} />
                  <Box className="customer-nick">{member.memberNick}</Box>
                  <Box className="customer-points">
                    {member.memberPoints} points
                  </Box>
                </Stack>
              );
            })
          ) : (
            <Box className="no-data">No customers yet!</Box>
          )}
        </Stack>
      </Container>
    </div>
  );
}

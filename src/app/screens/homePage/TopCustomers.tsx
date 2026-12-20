import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Container, Stack } from "@mui/material";
import { motion } from "framer-motion";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import Reveal from "../../components/reveal";
import { retrieveTopUsers } from "./selector";
import { Member } from "../../../lib/types/member";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR **/
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

const medals = ["gold", "silver", "bronze"];

export default function TopCustomers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <div className="top-customers-frame">
      <Container>
        <Reveal>
          <Stack className="section-head">
            <Box className="category-title">Top customers</Box>
            <Box className="section-sub">
              Every paid order gives 1 point. Thank you for choosing MOTORA!
            </Box>
          </Stack>
        </Reveal>
        <Stack className="customers">
          {topUsers.length !== 0 ? (
            topUsers.map((member: Member, index: number) => {
              const imagePath = member.memberImage
                ? `${serverApi}/${member.memberImage}`
                : "/icons/default-user.svg";
              return (
                <motion.div
                  key={member._id}
                  className={`customer-box ${medals[index] ?? ""}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <span className="customer-rank">
                    {index < 3 && <EmojiEventsIcon fontSize="small" />}#
                    {index + 1}
                  </span>
                  <img src={imagePath} alt={member.memberNick} />
                  <Box className="customer-nick">{member.memberNick}</Box>
                  <Box className="customer-points">
                    {member.memberPoints} points
                  </Box>
                </motion.div>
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

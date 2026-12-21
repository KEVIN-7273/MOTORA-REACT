import React from "react";
import { Box, Button, Stack } from "@mui/material";

export default function Contact() {
  return (
    <Stack className="admin-letter-box">
      <Box className="admin-letter-title">Contact us</Box>
      <p>Send a message and we will answer by email.</p>
      <form className="admin-letter-frame">
        <label>Your name</label>
        <input type="text" placeholder="Type your name here" />
        <label>Your email</label>
        <input type="email" placeholder="Type your email here" />
        <label>Message</label>
        <textarea placeholder="Your message" />
        <Box className="admin-letter-button">
          <Button variant="contained">Send</Button>
        </Box>
      </form>
    </Stack>
  );
}

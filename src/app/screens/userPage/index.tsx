import React from "react";
import { Redirect } from "react-router-dom";
import { Box, Container, Stack } from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();

  if (!authMember) return <Redirect to="/" />;

  return (
    <div className="user-page">
      <Container>
        <Stack className="my-page-frame">
          <Stack className="my-page-left">
            <Box className="page-title">Modify member details</Box>
            <Box className="menu-content">
              <Settings />
            </Box>
          </Stack>

          <Stack className="my-page-right">
            <Box className="order-info-box">
              <img
                src={
                  authMember.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                className="order-user-avatar"
                alt="user"
              />
              <Box className="order-user-name">{authMember.memberNick}</Box>
              <Box className="order-user-type">{authMember.memberType}</Box>
              <Stack className="user-info-list">
                <span>
                  <PhoneOutlinedIcon fontSize="small" />
                  {authMember.memberPhone ? authMember.memberPhone : "no phone"}
                </span>
                <span>
                  <LocationOnOutlinedIcon fontSize="small" />
                  {authMember.memberAddress
                    ? authMember.memberAddress
                    : "no address"}
                </span>
                <span>
                  <StarOutlineIcon fontSize="small" />
                  {authMember.memberPoints} points
                </span>
              </Stack>
              <Box className="user-desc">
                {authMember.memberDesc
                  ? authMember.memberDesc
                  : "No description"}
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}

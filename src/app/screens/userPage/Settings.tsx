import React from "react";
import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

export function Settings() {
  return (
    <Box className="settings">
      <Box className="member-media-frame">
        <img src="/icons/default-user.svg" className="mb-image" alt="" />
        <div className="media-change-box">
          <span>Upload image</span>
          <p>JPG, JPEG, PNG formats only!</p>
          <Button
            component="label"
            variant="outlined"
            size="small"
            startIcon={<CloudUploadOutlinedIcon />}
          >
            Choose
            <input type="file" hidden />
          </Button>
        </div>
      </Box>

      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Username</label>
          <input className="spec-input" type="text" placeholder="minsu" />
        </div>
      </Box>

      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">Phone</label>
          <input className="spec-input" type="text" placeholder="no phone" />
        </div>
        <div className="short-input">
          <label className="spec-label">Address</label>
          <input className="spec-input" type="text" placeholder="no address" />
        </div>
      </Box>

      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Description</label>
          <textarea className="spec-textarea" placeholder="no description" />
        </div>
      </Box>

      <Box className="save-box">
        <Button variant="contained">Save</Button>
      </Box>
    </Box>
  );
}

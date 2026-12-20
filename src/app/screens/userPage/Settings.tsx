import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Messages, serverApi } from "../../../lib/config";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import MemberService from "../../services/MemberService";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg"
  );
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>(
    {
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
    }
  );

  /** HANDLERS **/
  const memberNickHandler = (e: T) => {
    setMemberUpdateInput({ ...memberUpdateInput, memberNick: e.target.value });
  };

  const memberPhoneHandler = (e: T) => {
    setMemberUpdateInput({ ...memberUpdateInput, memberPhone: e.target.value });
  };

  const memberAddressHandler = (e: T) => {
    setMemberUpdateInput({
      ...memberUpdateInput,
      memberAddress: e.target.value,
    });
  };

  const memberDescHandler = (e: T) => {
    setMemberUpdateInput({ ...memberUpdateInput, memberDesc: e.target.value });
  };

  const handleImageViewer = (e: T) => {
    const file = e.target.files[0];
    if (!file) return;
    const fileType = file.type;
    const validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];

    if (!validateImageTypes.includes(fileType)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      setMemberUpdateInput({ ...memberUpdateInput, memberImage: file });
      setMemberImage(URL.createObjectURL(file));
    }
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        memberUpdateInput.memberNick === "" ||
        memberUpdateInput.memberPhone === ""
      ) {
        throw new Error(Messages.error3);
      }

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput);
      setAuthMember(result);

      await sweetTopSmallSuccessAlert("Modified successfully!", 700);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="settings">
      <Box className="member-media-frame">
        <img src={memberImage} className="mb-image" alt="" />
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
            <input type="file" hidden onChange={handleImageViewer} />
          </Button>
        </div>
      </Box>

      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Username</label>
          <input
            className="spec-input mb-nick"
            type="text"
            placeholder={authMember?.memberNick}
            value={memberUpdateInput.memberNick || ""}
            name="memberNick"
            onChange={memberNickHandler}
          />
        </div>
      </Box>

      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">Phone</label>
          <input
            className="spec-input mb-phone"
            type="text"
            placeholder={authMember?.memberPhone ?? "no phone"}
            value={memberUpdateInput.memberPhone || ""}
            name="memberPhone"
            onChange={memberPhoneHandler}
          />
        </div>
        <div className="short-input">
          <label className="spec-label">Address</label>
          <input
            className="spec-input mb-address"
            type="text"
            placeholder={authMember?.memberAddress ?? "no address"}
            value={memberUpdateInput.memberAddress || ""}
            name="memberAddress"
            onChange={memberAddressHandler}
          />
        </div>
      </Box>

      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Description</label>
          <textarea
            className="spec-textarea mb-description"
            placeholder={authMember?.memberDesc ?? "no description"}
            value={memberUpdateInput.memberDesc || ""}
            name="memberDesc"
            onChange={memberDescHandler}
          />
        </div>
      </Box>

      <Box className="save-box">
        <Button variant="contained" onClick={handleSubmitButton}>
          Save
        </Button>
      </Box>
    </Box>
  );
}

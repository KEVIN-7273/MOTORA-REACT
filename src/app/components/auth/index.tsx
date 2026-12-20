import React, { useState } from "react";
import { Box, Button, Fade, Modal, Stack, TextField } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/
  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };

  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  };

  const clearInputs = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      setAuthMember(result);
      clearInputs();
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      setAuthMember(result);
      clearInputs();
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal open={signupOpen} onClose={handleSignupClose} className="auth-modal">
        <Fade in={signupOpen}>
          <Stack className="auth-paper">
            <Box className="auth-side">
              <img src="/img/hero-car.svg" alt="car" />
              <Box className="auth-side-text">
                Join MOTORA and find parts for your Korean car.
              </Box>
            </Box>
            <Stack className="auth-form">
              <Box className="auth-title">Sign up</Box>
              <TextField
                size="small"
                label="Username"
                value={memberNick}
                onChange={handleUsername}
              />
              <TextField
                size="small"
                label="Phone number"
                value={memberPhone}
                onChange={handlePhone}
              />
              <TextField
                size="small"
                label="Password"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                className="auth-button"
                startIcon={<LoginIcon />}
                onClick={handleSignupRequest}
              >
                Sign up
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      <Modal open={loginOpen} onClose={handleLoginClose} className="auth-modal">
        <Fade in={loginOpen}>
          <Stack className="auth-paper">
            <Box className="auth-side">
              <img src="/img/hero-car.svg" alt="car" />
              <Box className="auth-side-text">
                Welcome back! Your cart is waiting for you.
              </Box>
            </Box>
            <Stack className="auth-form">
              <Box className="auth-title">Login</Box>
              <TextField
                size="small"
                label="Username"
                value={memberNick}
                onChange={handleUsername}
              />
              <TextField
                size="small"
                label="Password"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                className="auth-button"
                startIcon={<LoginIcon />}
                onClick={handleLoginRequest}
              >
                Login
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}

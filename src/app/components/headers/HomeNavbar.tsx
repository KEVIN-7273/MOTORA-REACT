import React from "react";
import Navbar, { NavbarProps } from "./Navbar";
import HeroSlider from "./HeroSlider";
import { useGlobals } from "../../hooks/useGlobals";

export default function HomeNavbar(props: NavbarProps) {
  const { authMember } = useGlobals();

  return (
    <div className="home-navbar">
      <Navbar {...props} transparent />
      <HeroSlider
        showSignup={!authMember}
        onSignup={() => props.setSignupOpen(true)}
      />
    </div>
  );
}

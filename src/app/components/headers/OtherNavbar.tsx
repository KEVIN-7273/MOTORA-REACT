import React from "react";
import Navbar, { NavbarProps } from "./Navbar";

export default function OtherNavbar(props: NavbarProps) {
  return (
    <div className="other-navbar">
      <Navbar {...props} />
    </div>
  );
}

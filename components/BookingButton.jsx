"use client";
import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import FlipBtn from "./FlipBtn";
import { CONTACT } from "@/app/data/contact";

let calConfigured = false;

// Opens the Cal.com booking pop-up. Several of these live on one page,
// so the Cal UI is configured only once.
const BookingButton = ({ children, className = "", hoverStyle = "" }) => {
  useEffect(() => {
    if (calConfigured) return;
    calConfigured = true;
    getCalApi().then((cal) =>
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          dark: { "cal-brand": "#FFB900", "cal-border-booker-width": "3px" },
        },
      })
    );
  }, []);

  return (
    <FlipBtn dataCal={CONTACT.calLink} className={className} hoverStyle={hoverStyle}>
      {children}
    </FlipBtn>
  );
};

export default BookingButton;

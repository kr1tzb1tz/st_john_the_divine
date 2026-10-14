import React from "react";
import { useTheme, useMediaQuery, Box, Typography, Button } from "@mui/material";
import ParkIcon from "@mui/icons-material/Park";
import StarIcon from "@mui/icons-material/Star";

//
// Bake Sale Configuration
//

interface BakeSaleConfig {
  title: string;
  tagline: string;
  orderMethod: string;
  orderDeadline: string;
  paymentNote: string;
  orderUrl: string;
  pickupDate: string;
  pickupTime: string;
  beneficiary: string;
  backgroundColor: string;
  cardColor: string;
  evergreen: string;
  evergreenDark: string;
  cranberry: string;
  cranberryDark: string;
  gold: string;
  textColor: string;
}

const config: BakeSaleConfig = {
  title: "Nativity Bake Sale",
  tagline: "Traditional Greek pastries, baked with love for your Christmas table",
  orderMethod: "ORDER ONLINE",
  orderDeadline: "November 8, 2026",
  paymentNote: "All orders must be paid for in advance.",
  orderUrl: "https://holiday-bake-sale.square.site/",
  pickupDate: "Tuesday, November 17, 2026",
  pickupTime: "3:00pm – 5:00pm",
  beneficiary: "All proceeds support local charity",
  backgroundColor: "#f3ebdc",
  cardColor: "#faf5ea",
  evergreen: "#2f5d3a",
  evergreenDark: "#1f3f27",
  cranberry: "#9b2c2c",
  cranberryDark: "#7a1f1f",
  gold: "#b0903d",
  textColor: "#4a3f33",
};

// Candy-stripe ribbon used as a trim at the top and bottom of the section
const ribbonStripes = `repeating-linear-gradient(
  -45deg,
  ${config.cranberry} 0px,
  ${config.cranberry} 14px,
  ${config.cardColor} 14px,
  ${config.cardColor} 20px,
  ${config.evergreen} 20px,
  ${config.evergreen} 34px,
  ${config.cardColor} 34px,
  ${config.cardColor} 40px
)`;

// Subtle linen texture layered over the background color
const linenTexture = `repeating-linear-gradient(
  0deg,
  rgba(74, 63, 51, 0.035) 0px,
  rgba(74, 63, 51, 0.035) 1px,
  transparent 1px,
  transparent 3px
), repeating-linear-gradient(
  90deg,
  rgba(74, 63, 51, 0.035) 0px,
  rgba(74, 63, 51, 0.035) 1px,
  transparent 1px,
  transparent 3px
)`;

//
// Ornament
//

function Ornament({ size }: { size: number }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        color: config.evergreen,
      }}
    >
      <Box
        sx={{
          width: size * 1.5,
          height: "2px",
          backgroundColor: config.evergreen,
          opacity: 0.6,
        }}
      />
      <ParkIcon sx={{ fontSize: size }} />
      <StarIcon sx={{ fontSize: size * 0.9, color: config.gold }} />
      <ParkIcon sx={{ fontSize: size }} />
      <Box
        sx={{
          width: size * 1.5,
          height: "2px",
          backgroundColor: config.evergreen,
          opacity: 0.6,
        }}
      />
    </Box>
  );
}

//
// Bake Sale Section
//

export default function BakeSaleSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <section id="bake-sale">
      <Box
        sx={{
          backgroundColor: config.backgroundColor,
          backgroundImage: linenTexture,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "100%", height: "8px", backgroundImage: ribbonStripes }} />

        <Box
          sx={{
            width: "100%",
            maxWidth: "1080px",
            padding: "2.5% 7.5%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: "760px",
              backgroundColor: config.cardColor,
              border: `3px solid ${config.evergreen}`,
              outline: `2px dashed ${config.cranberry}`,
              outlineOffset: "-12px",
              boxShadow: "0 8px 24px rgba(31, 63, 39, 0.12)",
              padding: isMobile ? "28px 20px" : "32px 48px",
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Ornament size={isMobile ? 18 : 22} />

            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: config.evergreenDark,
                textAlign: "center",
                lineHeight: 1,
              }}
            >
              {config.title}
            </Typography>

            <Typography
              variant="body1"
              component="p"
              sx={{
                textAlign: "center",
                color: config.textColor,
                fontStyle: "italic",
                letterSpacing: "0.02em",
                maxWidth: "520px",
                marginTop: "-4px",
              }}
            >
              {config.tagline}
            </Typography>

            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h5"
                component="p"
                sx={{ color: config.cranberry, fontWeight: 600 }}
              >
                {config.orderMethod} by {config.orderDeadline}
              </Typography>
              <Typography
                variant="body2"
                component="p"
                sx={{ color: config.textColor, fontWeight: 600 }}
              >
                {config.paymentNote}
              </Typography>
            </Box>

            <Button
              variant="contained"
              href={config.orderUrl}
              target="_blank"
              rel="noreferrer"
              size="large"
              disableElevation
              sx={{
                backgroundColor: config.cranberry,
                color: config.cardColor,
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "0.05em",
                paddingX: "36px",
                paddingY: "8px",
                border: `2px solid ${config.gold}`,
                "&:hover": {
                  backgroundColor: config.cranberryDark,
                },
              }}
            >
              Place Order
            </Button>

            <Typography
              variant="body1"
              component="p"
              sx={{ textAlign: "center", color: config.textColor }}
            >
              <Box
                component="span"
                sx={{ color: config.evergreen, fontWeight: 700 }}
              >
                Pick-up Day:
              </Box>{" "}
              {config.pickupDate}, {config.pickupTime}
            </Typography>

            <Typography
              variant="body2"
              component="p"
              sx={{
                color: config.gold,
                fontWeight: 600,
                fontStyle: "italic",
                textAlign: "center",
              }}
            >
              {config.beneficiary}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ width: "100%", height: "8px", backgroundImage: ribbonStripes }} />
      </Box>
    </section>
  );
}

import { useState } from "react";
import {
  useTheme,
  useMediaQuery,
  Container,
  Box,
  Button,
  IconButton,
  Modal,
  Typography,
  Theme,
  SxProps,
  styled,
  keyframes,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {
  EvergreenGarlandFrame,
  HeroSnowfall,
  NATIVITY_THEME_ENABLED,
  NativityWreath,
} from "@/components/NativityDecorations";
import { currentTheme } from "@/theme";

const HeroLayoutRoot = styled("section")(({ theme }) => ({
  color: theme.palette.common.white,
  position: "relative",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  justifyContent: "center",
  backgroundColor: "rgba(0,0,0,.5)",
  height: "100vh",
}));

const FadeIn = keyframes`
  0% { opacity: 0; }
  100% { opacity: 1;}
`;

const Background = styled(Box)({
  animation: `${FadeIn}`,
  animationDuration: "4s",
  animationFillMode: "forwards",
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  zIndex: -2,
});

interface HeroLayoutProps {
  sxBackground: SxProps<Theme>;
}

function HeroLayout(
  props: React.HTMLAttributes<HTMLDivElement> & HeroLayoutProps
) {
  const { sxBackground, children } = props;

  return (
    <HeroLayoutRoot id="hero">
      <Container
        sx={{
          mt: 3,
          mb: 14,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {children}
        <Background sx={sxBackground} />
      </Container>
    </HeroLayoutRoot>
  );
}

export default function HeroSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const backgroundImage = currentTheme.heroImage;
  const cursiveImage = "/images/hero_svg.svg";

  return (
    <HeroLayout
      sxBackground={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: "center",
        backgroundColor: "#000",
      }}
    >
      <HeroSnowfall />
      <img src={backgroundImage} style={{ display: "none" }} />
      <img
        style={{
          width: isMobile ? "90%" : "60%",
          position: "relative",
          zIndex: 1,
        }}
        src={cursiveImage}
        alt="St. John the Divine SVG"
      />
      {NATIVITY_THEME_ENABLED && (
        <Box
          sx={{
            mt: 2.5,
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant={isMobile ? "h5" : "h4"}
            component="p"
            sx={{
              color: "#f6df98",
              letterSpacing: "0.08em",
              textShadow: "0 2px 12px rgba(0, 0, 0, 0.75)",
            }}
          >
            Christ is Born! Glorify Him!
          </Typography>
          <Typography
            variant="subtitle1"
            component="p"
            lang="el"
            sx={{
              color: "rgba(255, 248, 228, 0.88)",
              fontFamily:
                '"Noto Serif", "Times New Roman", "Palatino Linotype", serif',
              fontStyle: "normal",
              fontSize: isMobile ? "0.95rem" : "1.1rem",
              letterSpacing: "0.02em",
              textShadow: "0 1px 8px rgba(0, 0, 0, 0.7)",
              mt: 0.25,
            }}
          >
            Χριστὸς Γεννᾶται! Δοξάσατε!
          </Typography>
          <Button
            onClick={() => setScheduleOpen(true)}
            variant="contained"
            startIcon={<NativityWreath size={isMobile ? 30 : 36} />}
            sx={{
              mt: 3,
              px: isMobile ? 2.5 : 3.5,
              py: 1,
              backgroundColor: "rgba(110, 20, 25, 0.88)",
              border: "1.5px solid #b0903d",
              color: "#fff",
              fontSize: isMobile ? "1.05rem" : "1.25rem",
              letterSpacing: "0.05em",
              boxShadow: "0 6px 20px rgba(0, 0, 0, 0.45)",
              "&:hover": {
                backgroundColor: "#8a1b21",
                borderColor: "#f6df98",
              },
            }}
          >
            View Nativity Schedule
          </Button>
          <Modal
            open={scheduleOpen}
            onClose={() => setScheduleOpen(false)}
            aria-label="The Feast of the Nativity Service Schedule"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "min(86vw, 480px, calc(84vh * 895 / 1120))",
                outline: "none",
              }}
            >
              <EvergreenGarlandFrame showOnMobile>
                <Box
                  sx={{
                    position: "relative",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
                    borderRadius: "4px",
                    overflow: "hidden",
                    backgroundColor: "#0e2f12",
                  }}
                >
                  <IconButton
                    onClick={() => setScheduleOpen(false)}
                    aria-label="Close schedule"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      zIndex: 10,
                      color: "#fff",
                      backgroundColor: "rgba(0, 0, 0, 0.45)",
                      border: "1px solid rgba(246, 223, 152, 0.55)",
                      "&:hover": {
                        backgroundColor: "rgba(110, 20, 25, 0.9)",
                      },
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                  <img
                    src="/images/nativity_schedule.webp"
                    alt="The Feast of the Nativity Service Schedule — Dec 24 Royal Hours 9:00 AM & Vesperal Divine Liturgy 4:30 PM; Dec 25 Festal Orthros 9:00 AM & Divine Liturgy 10:00 AM"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                    }}
                  />
                </Box>
              </EvergreenGarlandFrame>
            </Box>
          </Modal>
        </Box>
      )}
    </HeroLayout>
  );
}

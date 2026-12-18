import { AppProps } from "next/app";
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  responsiveFontSizes,
} from "@mui/material";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/styles/calendar.scss";
import "@/styles/global.scss";
import "@/styles/fonts.scss";
import "@/styles/nativity.scss";
import { currentTheme } from "@/theme";

export default function MyApp({
  Component,
  pageProps,
  // @ts-ignore
  props,
}: AppProps) {
  const theme = createTheme({
    palette: {
      primary: {
        main: currentTheme.primaryMain,
        // @ts-ignore
        hover: currentTheme.primaryHover,
      },
      secondary: {
        main: currentTheme.secondaryMain,
        // @ts-ignore
        hover: currentTheme.secondaryHover,
      },
    },
    typography: {
      //fontFamily: "Requiem",
      //fontFamily: "Staatliches",
      fontFamily: "Koulen",
    },
  });

  return (
    <ThemeProvider theme={responsiveFontSizes(theme)}>
      <main>
        <Component {...pageProps} />
        <CssBaseline />
      </main>
    </ThemeProvider>
  );
}

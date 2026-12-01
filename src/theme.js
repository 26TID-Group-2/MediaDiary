//We're importing the function "createTheme" from the MUI package.
import { createTheme } from "@mui/material/styles";

// Our design tokens from the design system.
/* This file collects all our colours, fonts and shapes in one place.
These are our "design tokens" from the design system in Figma. 
The whole app gets its colours from here, so if we change a colour here - it changes automatically everywhere its used in the app
*/
// The font for page titles and the app bar title. system-ui is the backup font.
// The font itself is loaded in index.html (Google Fonts).
const headingFontFamily = '"Aboreto", system-ui';

const theme = createTheme({
  palette: {
    primary: {
      main: "#5E35B1",
      dark: "#4527A0",
      light: "#6B5CC5",
    },
    secondary: {
      main: "#D84315",
      dark: "#BF360C",
      light: "#FF7043",
    },
    error: {
      main: "#C62828",
      dark: "#B71C1C",
      light: "#E57373",
    },
    text: {
      primary: "#1F1633",
      secondary: "#49454F",
    },
    background: {
      default: "#F3EFFB",
      paper: "#FFFFFF",
    },
    //Greys: main is the cover placeholder on the cards, light is for disabled things.
    grey: {
      main: "#5F5F6B",
      light: "#DBDADA",
    },
  },
  typography: {
    //Font - all text should in our app be Roboto font. sans-serif is a backup font - If roboto can't be loaded for some reason, the browser uses a similiar font instead.
    fontFamily: "Roboto, sans-serif",

    //Page titles (h4) and section headings (h5) use the heading font.
    //Aboreto only exists in weight 400, so we set that, otherwise the browser fakes a bold.
    //h6 is NOT changed here: it is also used for card titles and dialog titles.
    h4: { fontFamily: headingFontFamily, fontWeight: 400 },
    h5: { fontFamily: headingFontFamily, fontWeight: 400 },
  },
  shape: {
    //How rounded the corners should be on cards, buttons etc. The bigger the number, the rounder the corner.
    borderRadius: 16,
  },
});

//Important line to make sure that other files are allowed to get and use the theme by importing it.
export default theme;

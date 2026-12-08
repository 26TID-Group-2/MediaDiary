//We're importing the function "createTheme" from the MUI package.
import { createTheme } from "@mui/material/styles";

// Our design tokens from the design system.
/* This file collects all our colours, fonts and shapes in one place.
These are our "design tokens" from the design system in Figma. 
The whole app gets its colours from here, so if we change a colour here - it changes automatically everywhere its used in the app
*/
// The font for page titles and the app bar title. system-ui is the backup font.
// The font itself is loaded in index.html (Google Fonts).
const headingFontFamily = '"Cinzel", system-ui';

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
      paper: "#FEFDFF",
      navigation: "#DFD7EF",
    },
    //Greys: main is the cover placeholder on the cards, light is for disabled things.
    grey: {
      main: "#5F5F6B",
      light: "#DBDADA",
    },

    divider: "#CFC2E8",
  },
  typography: {
    //Font - all text should in our app be Roboto font. sans-serif is a backup font - If roboto can't be loaded for some reason, the browser uses a similiar font instead.
    fontFamily: "Roboto, sans-serif",

    //Page titles (h4) and section headings (h5) use the heading font.
    //Cinzel comes in weights 400 to 900. We use 400 (regular) for now - change fontWeight here to make headers thicker.
    //h6 is NOT changed here: it is also used for card titles. Dialog titles are styled in "components" below.
    h4: { fontFamily: headingFontFamily, fontWeight: 400 },
    h5: { fontFamily: headingFontFamily, fontWeight: 400 },
  },
  shape: {
    //How rounded the corners should be on cards, buttons etc. The bigger the number, the rounder the corner.
    borderRadius: 16,
  },
  //Changes to how specific MUI components look, everywhere in the app.
  components: {
    //The heading of every dialog (pop-up window): heading font, in our purple.
    MuiDialogTitle: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontFamily: headingFontFamily,
          fontWeight: 600,
          color: theme.palette.primary.main,
        }),
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.navigation,
          backgroundImage: "none",
          color: theme.palette.text.primary,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }),
      },
    },

    MuiBottomNavigation: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.navigation,
          borderTop: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
  },
});

//Important line to make sure that other files are allowed to get and use the theme by importing it.
export default theme;

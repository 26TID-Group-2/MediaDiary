import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import AddMediaDialog from "./AddMediaDialog";

// MUI components
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Fab from "@mui/material/Fab";
// MUI icons
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";

export default function NavAppBar({ lists, onMediaItemAdded }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);

  const isProfilePage = location.pathname === "/profile";

  return (
    <>
      {/*  */}
      {/* Top app bar */}
      {/*  */}
      <AppBar position="fixed">
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: "primary.main",
              textDecoration: "none",
              fontFamily: (theme) => theme.typography.h4.fontFamily,
              fontWeight: 600,
              "&:hover, &:active, &:visited": {
                color: "primary.main",
                textDecoration: "none",
              },
            }}
          >
            Media Diary
          </Typography>

          {/* Open and close profile page */}
          <IconButton
            color="primary"
            edge="end"
            sx={{ ml: "auto" }}
            aria-label={isProfilePage ? "Close profile" : "Open profile"}
            onClick={() =>
              isProfilePage ? navigate(-1) : navigate("/profile")
            }
          >
            {isProfilePage ? <CloseIcon /> : <AccountCircleIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* spacer in the height of the app bar to adjust where page content starts */}
      <Toolbar />

      {/*  */}
      {/* Bottom navigation bar */}
      {/*  */}
      <Paper
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (theme) => theme.zIndex.appBar,
        }}
        elevation={3}
      >
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <BottomNavigationAction
            label="My Lists"
            component={Link}
            to="/"
            value="/"
          />

          <BottomNavigationAction
            label="Friends"
            component={Link}
            to="/friends"
            value="/friends"
          />
        </BottomNavigation>
        <Fab
          aria-label="Add media"
          onClick={() => setOpen(true)}
          sx={{
            position: "absolute",
            top: -28,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "primary.main",
            color: "background.default",
            "&:hover": {
              backgroundColor: "primary.dark",
            },
          }}
        >
          <AddIcon />
        </Fab>
        <AddMediaDialog
          open={open}
          onClose={() => setOpen(false)}
          lists={lists}
          onAddMedia={onMediaItemAdded}
        />
      </Paper>
    </>
  );
}

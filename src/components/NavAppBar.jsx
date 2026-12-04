import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";

import { Link, useLocation, useNavigate } from "react-router-dom";

export default function NavAppBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isProfilePage = location.pathname === "/profile";

  return (
    <Box>
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: "inherit",
              textDecoration: "none",
              fontFamily: (theme) => theme.typography.h4.fontFamily,
              fontWeight: 600,
            }}
          >
            Media Diary
          </Typography>
          <IconButton
            color="inherit"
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
      {!isProfilePage && (
        <Tabs
          value={location.pathname}
          textColor="inherit"
          sx={{
            px: 2,
            my: 1,
            minHeight: 36,

            "& .MuiTabs-indicator": {
              // backgroundColor: "white",
              height: 2,
            },

            "& .MuiTab-root": {
              color: "inherit",
              opacity: 1,
              textTransform: "none",
              minHeight: 36,
              minWidth: 0,
              padding: "6px 0",
              marginRight: 3,
            },
          }}
        >
          <Tab label="My Lists" component={Link} to="/" value="/" />

          <Tab
            label="Friends' Lists"
            component={Link}
            to="/friends"
            value="/friends"
          />
        </Tabs>
      )}
    </Box>
  );
}

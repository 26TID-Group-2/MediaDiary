import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";

//The switch at the top of the card: "Log In" or "Sign Up"
export default function AuthModeToggle({ mode, onChange }) {
  function handleChange(event, newMode) {
    if (newMode !== null) onChange(newMode);
  }

  return (
    <ToggleButtonGroup
      value={mode}
      exclusive
      fullWidth
      onChange={handleChange}
      aria-label="Choose Log In or Sign Up"
      sx={{
        mb: 2,
        "& .MuiToggleButton-root": {
          textTransform: "none",
          fontSize: "1rem",
          color: "text.secondary",
        },
        "& .MuiToggleButton-root.Mui-selected, & .MuiToggleButton-root.Mui-selected:hover":
          {
            bgcolor: "background.default",
            color: "primary.dark",
            fontWeight: 500,
          },
      }}
    >
      {/* value is what we get as newMode when the button is clicked */}
      <ToggleButton value="login">Log In</ToggleButton>
      <ToggleButton value="signup">Sign Up</ToggleButton>
    </ToggleButtonGroup>
  );
}

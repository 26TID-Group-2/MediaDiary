import Button from "@mui/material/Button";

//Our main purple button - It'll say "Log in" or "Create account", depending on the children prop
//it gets its value in LogInForm and SignUpForm
export default function PrimaryButton({ type, disabled, children }) {
  return (
    <Button
      type={type}
      disabled={disabled}
      variant="contained"
      fullWidth
      size="large"
      sx={{ mt: 3, py: 1.25, textTransform: "none", fontSize: "1rem" }}
    >
      {children}
    </Button>
  );
}

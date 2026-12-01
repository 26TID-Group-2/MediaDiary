import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import PrimaryButton from "../PrimaryButton.jsx";

//The sign up form. usernam We have a username field, password, and repeat password field
export default function SignUpForm({ onSignUp }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  //Only show the "not the same" error once the user has started typing the second password
  const passwordsDoNotMatch =
    confirmPassword !== "" && confirmPassword !== password;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await onSignUp(username.trim(), password);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Repeat password"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        autoComplete="new-password"
        error={passwordsDoNotMatch}
        helperText={
          passwordsDoNotMatch ? "The passwords are not the same." : ""
        }
        fullWidth
        margin="normal"
      />

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <PrimaryButton
        type="submit"
        disabled={
          isLoading ||
          username.trim() === "" ||
          password === "" ||
          confirmPassword === "" ||
          passwordsDoNotMatch
        }
      >
        {isLoading ? "Creating account…" : "Create account"}
      </PrimaryButton>
    </Box>
  );
}

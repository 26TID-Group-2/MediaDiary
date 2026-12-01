import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import PrimaryButton from "../PrimaryButton.jsx";

//The log in form: username, password and a "Log in" button.
//onLogin is a function from AuthPage that does the actual logging in.
//initialUsername lets AuthPage fill in the username, for example right after signing up.
export default function LoginForm({ onLogin, initialUsername = "" }) {
  const [username, setUsername] = useState(initialUsername);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  //true while we wait for Parse, so the button can't be clicked twice
  const [isLoading, setIsLoading] = useState(false);

  //Runs when the user clicks "Log in" OR presses Enter in one of the fields
  async function handleSubmit(event) {
    event.preventDefault(); //stop the browser from reloading the page
    setError("");
    setIsLoading(true);
    try {
      await onLogin(username.trim(), password);
    } catch (err) {
      //For example "Invalid username/password."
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

      {/* MUI's Alert is read out loud by screen readers */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <PrimaryButton
        type="submit"
        disabled={isLoading || username.trim() === "" || password === ""}
      >
        {isLoading ? "Logging in…" : "Log in"}
      </PrimaryButton>
    </Box>
  );
}

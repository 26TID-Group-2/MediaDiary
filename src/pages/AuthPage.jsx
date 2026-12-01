import { useState } from "react";
import Alert from "@mui/material/Alert";
import AuthCard from "../components/auth/AuthCard.jsx";
import AuthModeToggle from "../components/auth/AuthModeToggle.jsx";
import LoginForm from "../components/auth/LoginForm.jsx";
import SignUpForm from "../components/auth/SignUpForm.jsx";
import { signUp, logIn, logOut } from "../services/authService.js";

//The first page you see when you are not logged in.
//It decides whether to show the log in form or the sign up form,
//and it is the only place that talks to authService. The forms only show fields and errors.
export default function AuthPage({ onAuthenticated }) {
  //"login" or "signup"
  const [mode, setMode] = useState("login");
  //The green message shown after a new account has been created
  const [successMessage, setSuccessMessage] = useState("");

  function handleModeChange(newMode) {
    setMode(newMode);
    setSuccessMessage("");
  }

  async function handleLogin(username, password) {
    const user = await logIn(username, password);
    onAuthenticated(user);
  }

  async function handleSignUp(username, password) {
    await signUp(username, password);
    await logOut();

    setSuccessMessage(
      `Your account "${username}" has been created. You can now log in.`,
    );
    setMode("login"); //go to the log in form
  }

  return (
    <AuthCard
      subtitle={
        mode === "login"
          ? "Welcome back! Log in to see your lists."
          : "Create an account to start your lists."
      }
    >
      <AuthModeToggle mode={mode} onChange={handleModeChange} />

      {successMessage && (
        <Alert severity="success" sx={{ mb: 1 }}>
          {successMessage}
        </Alert>
      )}

      {mode === "login" ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <SignUpForm onSignUp={handleSignUp} />
      )}
    </AuthCard>
  );
}

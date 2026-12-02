import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function AddFriendForm({ onFollow }) {
  const [username, setUsername] = useState("");

  async function onButtonClick(event) {
    event.preventDefault();

    if (!username.trim()) return;

    try {
      await onFollow(username.trim());
      setUsername("");
    } catch {
      // FriendsPage already displays the error.
    }
  }

  return (
    <form onSubmit={onButtonClick}>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <TextField
          label="Username"
          size="small"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <Button variant="contained" type="submit" disabled={!username.trim()}>
          Add friend
        </Button>
      </Box>
    </form>
  );
}

import { useState, useEffect } from "react";

import MediaList from "../components/MediaList";
import AddFriendForm from "../components/AddFriendForm.jsx";
import {
  followUser,
  getFollowing,
  getFollowingLists,
} from "../services/followService.js";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";

export default function FriendsPage({ mediaByList, onLoadMedia, lists }) {
  const [following, setFollowing] = useState([]);
  const [followingLists, setFollowingLists] = useState([]);

  useEffect(() => {
    async function loadFollowing() {
      try {
        setFollowing(await getFollowing());
        setFollowingLists(await getFollowingLists());
      } catch (error) {
        console.error(error.message);
      }
    }

    loadFollowing();
  }, []);

  useEffect(() => {
    followingLists.forEach((list) => {
      onLoadMedia(list.id);
    });
  }, [followingLists, onLoadMedia]);

  async function handleFollow(username) {
    try {
      await followUser(username);

      setFollowing(await getFollowing());
      setFollowingLists(await getFollowingLists());
    } catch (error) {
      alert(error.message);
      throw error;
    }
  }

  return (
    <Container sx={{ pt: 4, pb: 12 }}>
      <Typography variant="h4" component="h1">
        Friends
      </Typography>

      {/* Adding new friends */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" component="h2">
          Add a friend
        </Typography>
        <AddFriendForm onFollow={handleFollow} />
      </Box>

      {/* Display the user's friends */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" component="h2">
          Following ({following.length}){" "}
        </Typography>

        {following.map((user) => (
          <p key={user.id}>
            {user.username}{" "}
            <IconButton>
              {" "}
              <ClearIcon size="xs" />{" "}
            </IconButton>
          </p>
        ))}
      </Box>

      {/* Display friends' lists */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" component="h2">
          Friends' Lists
        </Typography>

        {followingLists.map((list) => (
          <Box key={list.id}>
            <MediaList
              list={list}
              lists={lists}
              items={mediaByList[list.id] ?? []}
              readOnly
            />
          </Box>
        ))}
      </Box>
    </Container>
  );
}

import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import LiveTvOutlinedIcon from "@mui/icons-material/LiveTvOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import ThumbDownOutlinedIcon from "@mui/icons-material/ThumbDownOutlined";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

// These strings must match the values stored in Back4App exactly.
export const MEDIA_TYPES = ["Book", "Movie", "TV"];
export const STATUSES = ["Interested", "In Progress", "Finished"];

// The user's opinion of an item. It is optional: no opinion is stored as "" (blank).
export const OPINIONS = ["Disliked", "Liked", "Loved"];

// icon: shown when the option is not chosen. selectedIcon: shown when it is chosen (filled).
export const opinionInfo = {
  Disliked: {
    icon: ThumbDownOutlinedIcon,
    selectedIcon: ThumbDownIcon,
    label: "Disliked",
  },
  Liked: {
    icon: ThumbUpOutlinedIcon,
    selectedIcon: ThumbUpIcon,
    label: "Liked",
  },
  Loved: {
    icon: FavoriteBorderIcon,
    selectedIcon: FavoriteIcon,
    label: "Loved",
  },
};

export const typeInfo = {
  Book: { icon: MenuBookOutlinedIcon, label: "Book" },
  Movie: { icon: MovieOutlinedIcon, label: "Movie" },
  TV: { icon: LiveTvOutlinedIcon, label: "TV" },
};

// Used when a row has a type we don't recognise, so one bad row
// doesn't crash the whole list.
export const unknownTypeInfo = {
  icon: HelpOutlineOutlinedIcon,
  label: "Unknown",
};

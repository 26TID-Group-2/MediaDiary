//Our list item component. One card that shows a movie, tv show or book.
//It's a reusable building block - we just write it once, and App uses it once for every item in our list.

import { useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import EditItemDialog from "./EditItemDialog";
import AddMediaDialog from "./AddMediaDialog";
import {
  typeInfo,
  unknownTypeInfo,
  opinionInfo,
} from "../models/mediaConstants";
import useMenu from "../hooks/useMenu";

// The card gets ONE item and shows it.
// It does not own the item's data: status and opinion come straight from
// the item, and changes go UP through onSave / onRemove.
function MediaCard({
  item,
  lists = [],
  onSave,
  onRemove,
  onAddMedia,
  readOnly = "false",
}) {
  const { title, type, creator, releaseYear, status, opinion, pictureUrl } =
    item;

  const { menuAnchor, isMenuOpen, handleMenuOpen, handleMenuClose } = useMenu();

  const { icon: TypeIcon, label: typeLabel } =
    typeInfo[type] ?? unknownTypeInfo;

  // undefined when the item has no opinion
  const OpinionIcon = opinionInfo[opinion]?.selectedIcon;

  // Only state about how the card LOOKS is kept here:
  const [isEditOpen, setIsEditOpen] = useState(false); // is the edit dialog open?
  const [isAddToListOpen, setIsAddToListOpen] = useState(false); // is the add-to-list dialog open?
  const [imageFailed, setImageFailed] = useState(false); // did the picture fail to load?

  const showImage = pictureUrl && !imageFailed;

  function handleEditClick() {
    handleMenuClose();
    setIsEditOpen(true);
  }

  function handleAddToListClick() {
    handleMenuClose();
    setIsAddToListOpen(true);
  }

  return (
    <Card sx={{ width: 280, borderRadius: 1 }}>
      {/* Cover: the picture, or a grey placeholder if there is none
        (or if it failed to load). */}
      {showImage ? (
        <CardMedia
          component="img"
          image={pictureUrl}
          alt=""
          loading="lazy"
          onError={() => setImageFailed(true)}
          sx={{ height: 160, objectFit: "cover", objectPosition: "top" }}
        />
      ) : (
        <Box
          sx={{
            height: 160,
            bgcolor: "grey.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageOutlinedIcon sx={{ fontSize: 48, color: "common.white" }} />
        </Box>
      )}

      <CardContent>
        {/* TOP ROW: the text. */}
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            {/* Left side: icon + title, and creator + year below. */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* titleAccess gives the icon a text that screen readers
                  read aloud, for example "Movie". */}
              <TypeIcon
                sx={{ color: "primary.dark" }}
                titleAccess={typeLabel}
              />
              <Tooltip title={title} placement="top">
                <Typography
                  variant="h6"
                  component="h3"
                  noWrap
                  sx={{ color: "primary.dark" }}
                >
                  {title}
                </Typography>
              </Tooltip>
            </Box>
            {/* creator is an array: .join(", ") turns
                ["Marta Kauffman", "David Crane"] into
                "Marta Kauffman, David Crane". */}
            <Tooltip title={creator.join(", ")} placement="top">
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {creator.join(", ")}
              </Typography>
            </Tooltip>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {releaseYear}
            </Typography>
          </Box>
        </Box>

        {/* BOTTOM ROW: status tag and opinion on the left, "..." on the right.*/}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
          }}
        >
          {/* Left side: the status tag, with the opinion chip right next to it.
              The opinion is just a tag, not a button: changing it happens in the edit dialog.
              With no opinion, no chip is shown. flexWrap lets the chips go on two lines
              if the card is narrow. */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Chip
              label={status}
              size="small"
              sx={{ bgcolor: "background.default" }}
            />
            {OpinionIcon && (
              <Chip
                icon={<OpinionIcon />}
                label={opinionInfo[opinion].label}
                size="small"
                sx={{
                  bgcolor: "background.default",
                  //The icon in the stronger purple
                  "& .MuiChip-icon": { color: "primary.main" },
                }}
              />
            )}
          </Box>

          <>
            <IconButton
              aria-label={`More options for ${title}`}
              aria-haspopup="true"
              aria-expanded={isMenuOpen}
              onClick={handleMenuOpen}
            >
              <MoreHorizIcon />
            </IconButton>

            <Menu
              anchorEl={menuAnchor}
              open={isMenuOpen}
              onClose={handleMenuClose}
            >
              {!readOnly && (
                <MenuItem onClick={handleEditClick}>Edit item</MenuItem>
              )}
              <MenuItem onClick={handleAddToListClick}>Add to list</MenuItem>
            </Menu>
          </>
        </Box>
      </CardContent>

      {isEditOpen && (
        <EditItemDialog
          item={item}
          onClose={() => setIsEditOpen(false)}
          onSave={(changes) => onSave(item.id, changes)}
          onRemove={() => onRemove(item.id)}
        />
      )}
      {/* the same dialog as the + button, but filled in with this item.
          Not offered: the list the item is already on. */}
      <AddMediaDialog
        open={isAddToListOpen}
        onClose={() => setIsAddToListOpen(false)}
        lists={lists.filter((list) => list.id !== item.listId)}
        initialItem={item}
        onAddMedia={onAddMedia}
      />
    </Card>
  );
}

export default MediaCard;

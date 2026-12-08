import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ConfirmRemoveDialog from "./ConfirmRemoveDialog";
import MediaPreview from "./MediaPreview";
import { STATUSES } from "../models/mediaConstants";

// Edit one item: its status and whether it was liked, or remove it.
// This component is only rendered while it is open (MediaCard decides that),
// so the draft state below starts fresh from the item every time.
export default function EditItemDialog({ item, onClose, onSave, onRemove }) {
  const { title, type, creator, releaseYear, pictureUrl } = item;

  // The draft: changes only become real when the user presses Save.
  const [selectedStatus, setSelectedStatus] = useState(item.status);
  const [selectedLiked, setSelectedLiked] = useState(item.liked);

  // Controls smaller "are you sure?" dialog.
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  function handleSave() {
    onSave({ status: selectedStatus, liked: selectedLiked });
    onClose();
  }

  function handleConfirmRemove() {
    setIsConfirmOpen(false);
    onRemove();
    onClose();
  }

  return (
    <>
      <Dialog
        open
        onClose={onClose}
        aria-labelledby="edit-item-title"
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle id="edit-item-title">Edit item</DialogTitle>

        <DialogContent>
          {/* The item, shown the same way as in the add dialog */}
          <MediaPreview
            title={title}
            creator={creator}
            releaseYear={releaseYear}
            pictureUrl={pictureUrl}
            type={type}
          />

          {/* Status chips */}
          <Typography
            variant="subtitle2"
            sx={{ mt: 3, mb: 1 }}
            id="status-label"
          >
            Status
          </Typography>
          <Box
            role="group"
            aria-labelledby="status-label"
            sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}
          >
            {STATUSES.map((option) => {
              const isSelected = option === selectedStatus;
              return (
                <Chip
                  key={option}
                  label={option}
                  clickable
                  color={isSelected ? "primary" : "default"}
                  variant={isSelected ? "filled" : "outlined"}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStatus(option)}
                />
              );
            })}
          </Box>

          {/* heart button: toggles the like state, saved with "Save changes" */}
          <Box sx={{ mt: 2 }}>
            <IconButton
              onClick={() => setSelectedLiked(!selectedLiked)}
              aria-pressed={Boolean(selectedLiked)}
              aria-label={
                selectedLiked ? "Remove from favourites" : "Add to favourites"
              }
            >
              {selectedLiked ? (
                <FavoriteIcon sx={{ color: "primary.main" }} />
              ) : (
                <FavoriteBorderIcon sx={{ color: "primary.main" }} />
              )}
            </IconButton>
          </Box>

          <Button
            color="error"
            variant="outlined"
            onClick={() => setIsConfirmOpen(true)}
            sx={{ mt: 2 }}
          >
            Remove from list
          </Button>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} sx={{ color: "primary.dark" }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave}>
            Save changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation dialog, opened on top of the edit dialog */}
      <ConfirmRemoveDialog
        open={isConfirmOpen}
        title="Remove item?"
        message={`"${title}" will be removed from this list.`}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmRemove}
      />
    </>
  );
}

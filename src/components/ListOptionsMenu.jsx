import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import IconButton from "@mui/material/IconButton";
import { renameList, removeList } from "../services/listService";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
// MUI's own name for this trash-can icon is "Delete".
import RemoveIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import AddMediaDialog from "./AddMediaDialog";
import useMenu from "../hooks/useMenu";
import useRemove from "../hooks/useRemove";
import ConfirmRemoveDialog from "./ConfirmRemoveDialog";

export default function ListOptionsMenu({ list, lists, onAddMedia, setLists }) {
  const { menuAnchor, isMenuOpen, handleMenuOpen, handleMenuClose } = useMenu();

  const [addMediaOpen, setAddMediaOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const name = list.get("name") ?? "";

  // Remember what the user types as the new list name.
  const [newName, setNewName] = useState(name);

  const [isSaving, setIsSaving] = useState(false);

  function handleAddMediaOpen() {
    handleMenuClose();
    setAddMediaOpen(true);
  }

  function handleRenameOpen() {
    // Fill the input with the current list name.
    setNewName(name);

    handleMenuClose();
    setRenameOpen(true);
  }

  function handleConfirmationOpen() {
    handleMenuClose();
    setConfirmationOpen(true);
  }

  // useRemove does the database call and the error handling;
  // we only say how the list of lists changes afterwards.
  const { remove, isRemoving } = useRemove(removeList, (removedList) =>
    setLists((prevLists) =>
      prevLists.filter((each) => each.id !== removedList.id),
    ),
  );

  async function handleConfirmRemove() {
    const isRemoved = await remove(list);
    if (isRemoved) {
      setConfirmationOpen(false);
      handleMenuClose();
    }
  }

  async function handleRenameSave() {
    if (!newName.trim()) return;

    setIsSaving(true);

    try {
      await renameList(list, newName);

      // Trigger a re-render without changing the Parse objects.
      setLists((prevLists) => [...prevLists]);

      setRenameOpen(false);
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSaving(false);
    }
  }
  return (
    <>
      <IconButton
        aria-label={`More options for ${name}`}
        aria-haspopup="true"
        aria-expanded={isMenuOpen}
        onClick={handleMenuOpen}
      >
        <MoreHorizIcon />
      </IconButton>
      <Menu anchorEl={menuAnchor} open={isMenuOpen} onClose={handleMenuClose}>
        <MenuItem onClick={handleAddMediaOpen}>
          <AddIcon sx={{ mr: 1 }} /> Add media
        </MenuItem>
        <MenuItem onClick={handleRenameOpen}>
          <EditIcon sx={{ mr: 1 }} />
          Rename list
        </MenuItem>
        <MenuItem onClick={handleConfirmationOpen}>
          <RemoveIcon sx={{ mr: 1 }} />
          Remove list
        </MenuItem>
      </Menu>
      {/* Popup for renaming the list */}
      {/* move to component */}
      <Dialog
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        {/* Dialog heading */}
        <DialogTitle>Rename list</DialogTitle>

        {/* Input field for the new name */}
        <DialogContent>
          <TextField
            autoFocus
            label="List name"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            fullWidth
            margin="dense"
          />
        </DialogContent>

        {/* Buttons at the bottom of the dialog */}
        <DialogActions>
          <Button
            onClick={() => setRenameOpen(false)}
            sx={{ color: "primary.dark" }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleRenameSave}
            disabled={!newName.trim() || isSaving}
          >
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
      <AddMediaDialog
        open={addMediaOpen}
        onClose={() => setAddMediaOpen(false)}
        lists={lists}
        defaultListId={list.id}
        onAddMedia={onAddMedia}
      />
      <ConfirmRemoveDialog
        open={confirmationOpen}
        title="Remove list?"
        message={`"${name}" will be removed.`}
        onCancel={() => setConfirmationOpen(false)}
        onConfirm={handleConfirmRemove}
        isRemoving={isRemoving}
      />
    </>
  );
}

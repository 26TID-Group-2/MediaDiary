import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import Button from "@mui/material/Button";

// An "are you sure?" dialog for removing something (a media item, a list, ...).
//   open:       whether the dialog is shown
//   title:      the heading, e.g. "Remove item?"
//   message:    the explanation under the heading
//   onCancel:   runs when the user cancels or clicks outside the dialog
//   onConfirm:  runs when the user presses Remove
//   isRemoving: true while the removal is running, so Remove cannot be clicked twice
export default function ConfirmRemoveDialog({
  open,
  title,
  message,
  onCancel,
  onConfirm,
  isRemoving = false,
}) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} sx={{ color: "primary.dark" }}>
          Cancel
        </Button>
        <Button color="error" onClick={onConfirm} disabled={isRemoving}>
          Remove
        </Button>
      </DialogActions>
    </Dialog>
  );
}

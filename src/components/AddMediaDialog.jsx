import AddMedia from "./AddMedia";
import { Dialog, DialogTitle } from "@mui/material";

export default function AddMediaDialog({
  open,
  onClose,
  lists,
  defaultListId = "",
  initialItem,
  onAddMedia,
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Add New Media</DialogTitle>

      {/* AddMedia renders the form: the content, and the Cancel and Add buttons */}
      <AddMedia
        lists={lists}
        onClose={onClose}
        defaultListId={defaultListId}
        initialItem={initialItem}
        onAddMedia={onAddMedia}
      />
    </Dialog>
  );
}

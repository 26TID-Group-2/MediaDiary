import { useState } from "react";

// The shared steps for removing something from the database
// (a media item, a list, later a friend).
//
//   removeFn:  the database call, e.g. removeList. It gets whatever you pass to remove().
//   onRemoved: runs after the database call worked, to update the screen's state.
//
// Returns:
//   remove(target): does the removing. Gives back true if it worked, false if it failed
//                   (the error is shown to the user).
//   isRemoving:     true while the database call is running, so buttons can be disabled.
export default function useRemove(removeFn, onRemoved) {
  const [isRemoving, setIsRemoving] = useState(false);

  async function remove(target) {
    setIsRemoving(true);
    try {
      await removeFn(target);
      onRemoved(target);
      return true;
    } catch (error) {
      alert(error.message);
      return false;
    } finally {
      setIsRemoving(false);
    }
  }

  return { remove, isRemoving };
}

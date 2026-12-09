import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import { OPINIONS, opinionInfo } from "../models/mediaConstants";

// Three buttons for the user's opinion: Disliked, Liked, Loved.
// value is one of OPINIONS, or "" for no opinion.
// onChange gets the new value. Clicking the chosen button again gives "" (blank).
export default function OpinionPicker({ value, onChange }) {
  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }} id="opinion-label">
        Opinion
      </Typography>

      {/* exclusive: only one button can be chosen at a time.
          If the user clicks the chosen button again, MUI gives us null,
          which we turn into "" (no opinion). */}
      <ToggleButtonGroup
        exclusive
        fullWidth
        value={value || null}
        onChange={(event, newValue) => onChange(newValue ?? "")}
        aria-labelledby="opinion-label"
        sx={{
          //Normal capitalisation ("Liked", not "LIKED"), on one line
          "& .MuiToggleButton-root": {
            textTransform: "none",
            whiteSpace: "nowrap",
          },
          //The chosen button gets our light purple background and purple text,
          //also while the mouse is over it
          "& .MuiToggleButton-root.Mui-selected, & .MuiToggleButton-root.Mui-selected:hover":
            {
              bgcolor: "background.default",
              color: "primary.dark",
            },
        }}
      >
        {OPINIONS.map((opinion) => {
          const {
            icon: Icon,
            selectedIcon: SelectedIcon,
            label,
          } = opinionInfo[opinion];
          // filled icon when chosen, outlined when not
          const ShownIcon = opinion === value ? SelectedIcon : Icon;
          return (
            <ToggleButton key={opinion} value={opinion} sx={{ gap: 1 }}>
              <ShownIcon aria-hidden="true" />
              {label}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    </Box>
  );
}

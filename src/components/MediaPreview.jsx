import Box from "@mui/material/Box";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import { typeInfo, unknownTypeInfo } from "../models/mediaConstants";

// Shows one media item: the cover, the info and the type icon.
// Used in the dialogs for adding and editing an item.
export default function MediaPreview({
  title,
  creator = [],
  releaseYear,
  pictureUrl,
  type,
}) {
  const { icon: TypeIcon, label: typeLabel } =
    typeInfo[type] ?? unknownTypeInfo;

  return (
    // alignItems: "center" puts the type icon in the vertical middle
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {/* shows a grey default image when there is no cover picture */}
      {pictureUrl ? (
        <img
          src={pictureUrl}
          alt={title}
          style={{
            width: 64,
            height: 96,
            objectFit: "cover",
            borderRadius: 6,
            flexShrink: 0,
          }}
        />
      ) : (
        <Box
          sx={{
            width: 64,
            height: 96,
            borderRadius: "6px",
            bgcolor: "grey.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <ImageOutlinedIcon sx={{ fontSize: 32, color: "common.white" }} />
        </Box>
      )}

      {/* flex: 1 pushes the type icon to the right; minWidth: 0 lets long titles wrap */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <div>
          <strong>{title}</strong>
        </div>
        <div>{creator.join(", ") || "author unknown"}</div>
        {releaseYear && <div>{releaseYear}</div>}
      </Box>

      {/* titleAccess gives the icon a text that screen readers read aloud, for example "Movie" */}
      <TypeIcon
        titleAccess={typeLabel}
        sx={{ color: "primary.dark", flexShrink: 0 }}
      />
    </Box>
  );
}

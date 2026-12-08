import { useState } from "react";
import { addMediaItem } from "../services/mediaService";
import { searchBooks } from "../services/bookService";
import { searchMovies, getMovie } from "../services/movieService";
import IconButton from "@mui/material/IconButton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Chip from "@mui/material/Chip";
import MediaPreview from "./MediaPreview";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import {
  MEDIA_TYPES,
  STATUSES,
  typeInfo,
  unknownTypeInfo,
} from "../models/mediaConstants";
//const statuses = ["Interested", "In Progress", "Finished"]; // the possible statuses; it never changes, so it lives outside the component

// One clickable row in the search results: a small cover, the title and some details.
// Used for both books and movies.
function ResultRow({ imageUrl, title, details, onClick }) {
  return (
    <ListItem disablePadding>
      <ListItemButton onClick={onClick} sx={{ gap: 1.5 }}>
        <ListItemAvatar sx={{ minWidth: 0 }}>
          {imageUrl ? (
            // alt="" because the title is written next to the cover
            <img
              src={imageUrl}
              alt=""
              style={{
                width: 36,
                height: 54,
                objectFit: "cover",
                borderRadius: 4,
                display: "block",
              }}
            />
          ) : (
            <Box
              sx={{
                width: 36,
                height: 54,
                borderRadius: "4px",
                bgcolor: "grey.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ImageOutlinedIcon sx={{ fontSize: 18, color: "common.white" }} />
            </Box>
          )}
        </ListItemAvatar>
        <ListItemText
          primary={title}
          secondary={details}
          slotProps={{ primary: { sx: { fontWeight: 700 } } }}
        />
      </ListItemButton>
    </ListItem>
  );
}

const EMPTY_ITEM = {
  title: "",
  creator: [],
  type: "Book",
  pictureUrl: "",
  releaseYear: "",
  status: STATUSES[0],
  liked: false,
};
export default function AddMedia({
  lists,
  onClose,
  onAddMedia,
  initialItem,
  defaultListId,
}) {
  const [media, setMedia] = useState(initialItem ?? EMPTY_ITEM);

  // true when the item is already chosen (e.g. "Add to list" on a card),
  // so there is nothing to search for
  const hasInitialItem = Boolean(initialItem);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedListId, setSelectedListId] = useState(defaultListId ?? "");
  // searchResults stores the array of books returned by the Open Library API
  const [searchResults, setSearchResults] = useState([]);

  // movieResults stores the array of movies and series returned by the OMDb API
  const [movieResults, setMovieResults] = useState([]);

  // async because talking to the database (Back4App) takes time
  async function handleSubmit(event) {
    event.preventDefault(); // prevents the page from reloading

    try {
      // await pauses until the database confirms the item is saved, copy the media object, only the title gets trimmed
      const savedItem = await addMediaItem(selectedListId, {
        ...media,
        title: media.title.trim(),
      });

      // notify Home that a new item was saved so it appears immediately

      if (onAddMedia) {
        onAddMedia(selectedListId, savedItem);
      }

      //alert(`${media.title} was successfully added to the list!`);

      setMedia(EMPTY_ITEM);
      (setSearchQuery(""), setSelectedListId(""));

      if (onClose) {
        onClose(); // closes the modal
      }
    } catch (error) {
      // we catch any error from the database and show it
      alert(error.message);
    }
  }

  // the list the user has chosen in the dropdown
  const selectedList = lists.find((list) => list.id === selectedListId);
  // true if the chosen list is a "Movies & TV" list (chosen in AddListCard)
  const isMovieList = selectedList?.get("mediaType") === "MovieTV";

  // API search handler: asks movieService for a movie list, and bookService for a book list
  async function handleSearch() {
    try {
      if (isMovieList) {
        const foundMovies = await searchMovies(searchQuery);
        setMovieResults(foundMovies);
      } else {
        const foundBooks = await searchBooks(searchQuery);
        setSearchResults(foundBooks);
      }
    } catch (error) {
      alert(error.message);
    }
  }

  // builds Open Library cover URL from cover id
  function getCoverUrl(coverId) {
    if (!coverId) return "";
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  // runs when the user clicks a book in the results: fills the media object
  function handleSelectBook(book) {
    setMedia({
      ...media,
      title: book.title,
      creator: Array.isArray(book.author_name) ? book.author_name : [],
      releaseYear: book.first_publish_year
        ? String(book.first_publish_year)
        : "",
      pictureUrl: getCoverUrl(book.cover_i),
      type: "Book",
    });

    setSearchQuery(book.title);
    setSearchResults([]);
    // hides the search results
  }

  // runs when the user clicks a movie in the results: fills the media object
  async function handleSelectMovie(movie) {
    const newMedia = {
      ...media,
      title: movie.Title,
      creator: [],
      releaseYear: movie.Year,
      // OMDb writes "N/A" when there is no poster
      pictureUrl: movie.Poster !== "N/A" ? movie.Poster : "",
      // OMDb says "movie" or "series". We save "Movie" or "TV", like in mediaConstants.js
      type: movie.Type === "series" ? "TV" : "Movie",
    };
    setMedia(newMedia);

    setSearchQuery(movie.Title);
    // hides the search results
    setMovieResults([]);

    // the search does not include the director, so we ask OMDb for the whole movie
    const fullMovie = await getMovie(movie.imdbID);
    if (fullMovie.Director && fullMovie.Director !== "N/A") {
      // creator is an array, like for books. "A, B" becomes ["A", "B"]
      setMedia({ ...newMedia, creator: fullMovie.Director.split(", ") });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <DialogContent>
        {/* Box stacks the fields vertically, with a gap between them */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {/* a select works with strings, so we store the list id */}
          <TextField
            select
            fullWidth
            label="Select a list"
            value={selectedListId}
            onChange={(event) => {
              setSelectedListId(event.target.value);
              // a new list may need a different API, so we clear the old results
              setSearchResults([]);
              setMovieResults([]);
            }}
          >
            {lists.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.get("name")}
              </MenuItem>
            ))}
          </TextField>

          {/* title field and search button side by side (not needed when the item is already chosen) */}
          {!hasInitialItem && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <TextField
                fullWidth
                label="Title"
                // Disabled until a list is chosen: the list decides if we search for books or movies
                disabled={!selectedListId}
                value={searchQuery}
                // Enter searches, instead of trying to submit the whole form.
                // Once an item is chosen, Enter submits the form (adds the item) as usual.
                onKeyDown={(event) => {
                  if (event.key !== "Enter" || media.title) return;
                  event.preventDefault();
                  if (searchQuery.trim() && selectedListId) handleSearch();
                }}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSearchResults([]);
                  setMovieResults([]);
                  //typing again clears the previous choice, but keeps status and liked
                  if (media.title) {
                    setMedia({
                      ...media,
                      title: "",
                      creator: [],
                      releaseYear: "",
                      pictureUrl: "",
                    });
                  }
                }}
              />
              <Button
                type="button"
                variant="outlined"
                onClick={handleSearch}
                disabled={!searchQuery.trim() || !selectedListId}
              >
                Search
              </Button>
            </Box>
          )}

          {/* one clickable row per book or movie found */}
          {!hasInitialItem &&
            (searchResults.length > 0 || movieResults.length > 0) && (
              <List disablePadding>
                {searchResults.map((book) => (
                  <ResultRow
                    key={book.key} // unique id from Open Library, tells the books apart
                    imageUrl={getCoverUrl(book.cover_i)}
                    title={book.title}
                    details={[
                      book.author_name?.join(", ") || "author unknown",
                      book.first_publish_year,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                    onClick={() => handleSelectBook(book)}
                  />
                ))}
                {movieResults.map((movie) => (
                  <ResultRow
                    key={movie.imdbID} // unique id from OMDb, tells the movies apart
                    imageUrl={movie.Poster !== "N/A" ? movie.Poster : ""}
                    title={movie.Title}
                    details={movie.Year}
                    onClick={() => handleSelectMovie(movie)}
                  />
                ))}
              </List>
            )}

          {media.title && (
            <MediaPreview
              title={media.title}
              creator={media.creator}
              releaseYear={media.releaseYear}
              pictureUrl={media.pictureUrl}
              type={media.type}
            />
          )}

          {/* one chip per status: the chosen one is filled and purple, the others outlined */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{ mb: 1 }}
              id="add-status-label"
            >
              Status
            </Typography>
            <Box
              role="group"
              aria-labelledby="add-status-label"
              sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}
            >
              {STATUSES.map((option) => {
                const isSelected = option === media.status;
                return (
                  <Chip
                    key={option}
                    label={option}
                    clickable
                    color={isSelected ? "primary" : "default"}
                    variant={isSelected ? "filled" : "outlined"}
                    aria-pressed={isSelected}
                    onClick={() => setMedia({ ...media, status: option })}
                  />
                );
              })}
            </Box>
          </Box>

          {/* heart button: toggles the like state */}
          <Box>
            <IconButton
              onClick={() => setMedia({ ...media, liked: !media.liked })}
              aria-pressed={media.liked}
              aria-label={
                media.liked ? "Remove from favourites" : "Add to favourites"
              }
            >
              {media.liked ? (
                <FavoriteIcon sx={{ color: "primary.main" }} />
              ) : (
                <FavoriteBorderIcon sx={{ color: "primary.main" }} />
              )}
            </IconButton>
          </Box>
        </Box>
      </DialogContent>

      {/* The buttons at the bottom of the dialog */}
      <DialogActions>
        <Button onClick={onClose} sx={{ color: "primary.dark" }}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={!media.title || !selectedListId}
          sx={{
            bgcolor: "primary.main", //Purple button
            "&:hover": { bgcolor: "primary.dark" }, //Darker purple when hovered
          }}
        >
          Add
        </Button>
      </DialogActions>
    </form>
  );
}

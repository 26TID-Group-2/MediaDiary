import { useState } from "react";
import TextInput from "./TextInput";
import { addMediaItem } from "../services/mediaService";
import { searchBooks } from "../services/bookService";
import { searchMovies, getMovie } from "../services/movieService";
import IconButton from "@mui/material/IconButton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import {
  MEDIA_TYPES,
  STATUSES,
  typeInfo,
  unknownTypeInfo,
} from "../models/mediaConstants";
//const statuses = ["Interested", "In Progress", "Finished"]; // the possible statuses; it never changes, so it lives outside the component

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
      {/* Box stacks the fields vertically, with a gap between them */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {/* a select works with strings, so we store the list id */}
        <select
          value={selectedListId}
          onChange={(event) => {
            setSelectedListId(event.target.value);
            // a new list may need a different API, so we clear the old results
            setSearchResults([]);
            setMovieResults([]);
          }}
        >
          <option value="">Select a list</option>
          {lists.map((item) => (
            <option key={item.id} value={item.id}>
              {item.get("name")}
            </option>
          ))}
        </select>

        {/* title field and search button side by side */}
        <Box sx={{ display: "flex", gap: 1 }}>
          <TextInput
            value={searchQuery}
            onChange={(newValue) => {
              setSearchQuery(newValue);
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
          <button
            type="button"
            onClick={handleSearch}
            disabled={!searchQuery.trim() || !selectedListId}
          >
            Search
          </button>
        </Box>

        {/* one clickable row per book found */}
        {searchResults.map((book) => {
          const coverUrl = getCoverUrl(book.cover_i);

          return (
            <button
              type="button" // so it does not submit the form
              key={book.key} // unique id from Open Library, tells the books apart
              onClick={() => handleSelectBook(book)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                textAlign: "left",
              }}
            >
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={book.title}
                  style={{
                    width: 36,
                    height: 54,
                    objectFit: "cover",
                    borderRadius: 4,
                    flexShrink: 0,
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
                    flexShrink: 0,
                  }}
                >
                  <ImageOutlinedIcon
                    sx={{ fontSize: 18, color: "common.white" }}
                  />
                </Box>
              )}

              <span>
                <strong>{book.title}</strong>
                {" - "}
                {book.author_name?.join(", ") || "author unknown"}
                {book.first_publish_year ? `, ${book.first_publish_year}` : ""}
              </span>
            </button>
          );
        })}

        {/* one clickable row per movie or series found */}
        {movieResults.map((movie) => (
          <button
            type="button" // so it does not submit the form
            key={movie.imdbID} // unique id from OMDb, tells the movies apart
            onClick={() => handleSelectMovie(movie)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textAlign: "left",
            }}
          >
            {movie.Poster !== "N/A" ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                style={{
                  width: 36,
                  height: 54,
                  objectFit: "cover",
                  borderRadius: 4,
                  flexShrink: 0,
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
                  flexShrink: 0,
                }}
              >
                <ImageOutlinedIcon
                  sx={{ fontSize: 18, color: "common.white" }}
                />
              </Box>
            )}
            <span>
              <strong>{movie.Title}</strong>
              {movie.Year ? `, ${movie.Year}` : ""}
            </span>
          </button>
        ))}

        {media.title && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {" "}
            {/* shows default image when cover picture is undefined */}
            {media.pictureUrl ? (
              <img
                src={media.pictureUrl}
                alt={media.title || "Book cover"}
                style={{
                  width: 64,
                  height: 96,
                  objectFit: "cover",
                  borderRadius: 6,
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
                <ImageOutlinedIcon
                  sx={{ fontSize: 32, color: "common.white" }}
                />
              </Box>
            )}
            <Box>
              <div>
                <strong>{media.title}</strong>
              </div>
              <div>{media.creator.join(",") || "author unknow"}</div>
              {media.releaseYear && <div>{media.releaseYear}</div>}
            </Box>
          </Box>
        )}

        {/* one chip per status: the chosen one is filled, the others outlined */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {STATUSES.map((option) => (
            <Chip
              key={option}
              label={option}
              onClick={() => setMedia({ ...media, status: option })}
              variant={option === media.status ? "filled" : "outlined"}
              aria-pressed={option === media.status}
            />
          ))}
        </Box>

        {/* heart button: toggles the like state */}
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

        <button type="submit" disabled={!media.title || !selectedListId}>
          Add
        </button>
      </Box>
    </form>
  );
}

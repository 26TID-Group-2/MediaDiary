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

const statuses = ["Interested", "In Progress", "Finished"]; // the possible statuses; it never changes, so it lives outside the component

export default function AddMedia({
  lists,
  onClose,
  onAddMedia,
  initialItem,
  defaultListId,
}) {
  // use OnMediaItemAdded so the parent can update the list
  // stores what the user types
  const [searchQuery, setSearchQuery] = useState("");
  // title stores the title of the selected media
  const [title, setTitle] = useState(initialItem?.title ?? "");
  // selectedListId stores the id of the list chosen in the dropdown menu
  const [selectedListId, setSelectedListId] = useState(defaultListId);
  // searchResults stores the array of books returned by the Open Library API
  const [searchResults, setSearchResults] = useState([]);
  // movieResults stores the array of movies and tv shows by the OMDb Api
  const [movieResults, setMovieResults] = useState([]);
  // like: true = favourite, false = not favourite
  const [liked, setLike] = useState(false);
  // the chosen status; starts as "Interested" so there is always a valid value
  const [currentStatus, setCurrentStatus] = useState("Interested");
  // creator and year come from the book the user picks in the search results
  const [creator, setCreator] = useState(
    initialItem?.creator?.join(", ") ?? "",
  );
  const [year, setYear] = useState(initialItem?.releaseYear ?? "");
  // cover image URL for the selected book
  const [picture, setPicture] = useState(initialItem?.pictureUrl ?? "");
  // media type saved with the item
  const [mediaType, setMediaType] = useState(initialItem?.type ?? "Book");

  // Keep author_name as an array when selecting a book

  // async because talking to the database (Back4App) takes time
  async function handleSubmit(event) {
    event.preventDefault(); // prevents the page from reloading

    // find the full list object using the id stored in state
    const matchingList = lists.find((list) => list.id === selectedListId);

    if (!matchingList) {
      console.error("No list found");
      return;
    }

    // temporary: shows what will be saved once the database fields exist
    console.log(title, creator, year, currentStatus, liked);

    try {
      // await pauses until the database confirms the item is saved
      const savedItem = await addMediaItem(matchingList.id, {
        title: title.trim(),
        // the form shows creators as one text; the database wants an array
        creator:
          creator && creator !== "author unknown" ? creator.split(", ") : [],
        releaseYear: year ? String(year) : "", // the column is a String
        pictureUrl: picture,
        type: mediaType,
        status: currentStatus,
        liked,
      });
      // notify Home that a new item was saved so it appears immediately

      if (onAddMedia) {
        onAddMedia(matchingList.id, savedItem);
      }

      alert(`${title} was successfully added to the list!`);
      console.log(savedItem, "successfully saved");

      // reset the form after saving
      setTitle("");
      setSearchQuery("");
      setSelectedListId("");
      setCreator("");
      setYear("");
      setLike(false);
      setCurrentStatus("Interested");
      setPicture("");
      setMediaType("Book");

      if (onClose) {
        onClose(); // closes the modal
      }
    } catch (error) {
      // we catch any error from the database and show it
      alert(error.message);
    }
  }

  // API search handler: asks bookService for books matching the title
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

  // runs when the user clicks a book in the results: fills the form
  function handleSelectBook(book) {
    setCreator(Array.isArray(book.author_name) ? book.author_name : []);

    setTitle(book.title);
    setSearchQuery(book.title);
    setCreator(book.author_name?.join(", ") || "author unknown");
    setYear(book.first_publish_year || "");
    setPicture(getCoverUrl(book.cover_i));
    setMediaType("Book");

    // hides the search results
    setSearchResults([]);
  }

  // runs when the user clicks a movie in the results: fills the form
  async function handleSelectMovie(movie) {
    setTitle(movie.Title);
    setSearchQuery(movie.Title);
    setYear(movie.Year);
    // OMDb writes "N/A" when there is no poster
    setPicture(movie.Poster !== "N/A" ? movie.Poster : "");
    // OMDb says "movie" or "series". We save "Movie" or "TV", like in mediaConstants.js
    setMediaType(movie.Type === "series" ? "TV" : "Movie");

    // hides the search results
    setMovieResults([]);

    // the search does not include the director, so we ask OMDb for the whole movie
    const fullMovie = await getMovie(movie.imdbID);
    setCreator(
      fullMovie.Director !== "N/A" ? fullMovie.Director : "director unknown",
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Box stacks the fields vertically, with a gap between them */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {/* a select works with strings, so we store the list id */}
        <select
          value={selectedListId}
          onChange={(event) => setSelectedListId(event.target.value)}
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

              if (title) {
                setTitle("");
                setCreator("");
                setYear("");
                setPicture("");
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
                  <ImageOutlinedIcon sx={{ fontSize: 18, color: "white" }} />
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
                <ImageOutlinedIcon sx={{ fontSize: 18, color: "white" }} />
              </Box>
            )}
            <span>
              <strong>{movie.Title}</strong>
              {movie.Year ? `, ${movie.Year}` : ""}
            </span>
          </button>
        ))}

        {title && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {" "}
            {/* shows default image when cover picture is undefined */}
            {picture ? (
              <img
                src={picture}
                alt={title || "Book cover"}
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
                <ImageOutlinedIcon sx={{ fontSize: 32, color: "white" }} />
              </Box>
            )}
            <Box>
              <div>
                <strong>{title}</strong>
              </div>
              <div>{creator}</div>
              {year && <div>{year}</div>}
            </Box>
          </Box>
        )}

        {/* one chip per status: the chosen one is filled, the others outlined */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {statuses.map((option) => (
            <Chip
              key={option}
              label={option}
              onClick={() => setCurrentStatus(option)}
              variant={option === currentStatus ? "filled" : "outlined"}
              aria-pressed={option === currentStatus}
            />
          ))}
        </Box>

        {/* heart button: toggles the like state */}
        <IconButton
          onClick={() => setLike(!liked)}
          aria-pressed={liked}
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
        >
          {liked ? (
            <FavoriteIcon sx={{ color: "primary.main" }} />
          ) : (
            <FavoriteBorderIcon sx={{ color: "primary.main" }} />
          )}
        </IconButton>

        <button type="submit" disabled={!title || !selectedListId}>
          Add
        </button>
      </Box>
    </form>
  );
}

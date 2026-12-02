const API_KEY = import.meta.env.VITE_OMDB_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query) {
  const url = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_KEY}&s=${encodeURIComponent(query)}`;

  //call the server and wait for an answer
  const response = await fetch(url);

  //convert the answer from json into js object to be able to read it, and waits again
  const data = await response.json();

  //the movies are inside the Search array --> so it only returns those
  //if nothing is found, OMDb has no Search array, so we return an empty list instead
  return data.Search || [];
}

export async function getMovie(imdbId) {
  const url = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_KEY}&i=${imdbId}`;

  const response = await fetch(url);
  const data = await response.json();

  //here the answer is the movie itself, so we return all of it
  return data;
}

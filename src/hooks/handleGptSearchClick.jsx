import openai from "../utils/openai";
import { addGptMovieResult } from "../utils/gptSlice";
import searchMovieTMDB from "./searchMovieTMDB"; // ✅ import this

const handleGptSearchClick = async (searchText, dispatch) => {
  console.log(searchText);

  const gptQuery =
    "Act as a Movie recommendation system and suggest some movies for the query: " +
    searchText +
    ". Only give me names of 5 movies, comma separated like the example given ahead. Example Result: Gadar,Sholay,Don,Golmaal,Koi Mil Gaya";

  const gptResults = await openai.chat.completions.create({
    messages: [{ role: "user", content: gptQuery }],
    model: "gpt-4.1",
  });

  const gptMovies = gptResults.choices[0]?.message.content.split(",");

  const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));

  const tmdbResults = await Promise.all(promiseArray);

  dispatch(
    addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
  );
};

export default handleGptSearchClick;

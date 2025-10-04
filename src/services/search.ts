import axios from "axios";
import { MoviesSchema } from "../schemas/movie.schema.ts";

const api_url = `${process.env.MAIN_API_URL}/3/search`;

export const searchMovie = async (movieName: string): MovieType[] => {
  try {
    const api_movie_search = `${api_url}/movie?query=${movieName}&include_adult=false&language=en-US&page=1`;
    const response = await axios(api_movie_search, {
      headers: {
        accept: "application/json",
        Authorization: process.env.API_KEY,
      },
    });
    const result = MoviesSchema.safeParse(response.data.results);
    if (result.success) {
      return result.data;
    } else {
      console.log("error");
    }
  } catch (error) {
    console.log(error);
  }
};

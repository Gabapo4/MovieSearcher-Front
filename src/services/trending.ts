import axios from "axios";

const api_url = `${process.env.MAIN_API_URL}/3/trending`;

export const getTrendingMovies = async () => {
  try {
    const api_url_movie = `${api_url}/movie/day?language=en-US`;
    const response = await axios(api_url_movie, {
      headers: {
        accept: "application/json",
        Authorization: process.env.API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

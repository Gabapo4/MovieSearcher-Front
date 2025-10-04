import axios from "axios";

const api_url = `${process.env.MAIN_API_URL}/3/authentication`;

export const authApi = async () => {
  try {
    const response = await axios(api_url, {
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

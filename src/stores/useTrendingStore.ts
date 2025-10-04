import { create } from "zustand";

const useStore = create((set) => ({
  trendingMovies: [],
  setTrendingMovies: (data) => {
    set({
      trendingMovies: data,
    });
  },
}));

export default useStore;

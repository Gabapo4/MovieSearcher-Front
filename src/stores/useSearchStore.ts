import { create } from "zustand";

const useStore = create((set) => ({
  moviesSearched: [],
  setMoviesSearched: (data) => {
    set({
      moviesSearched: data,
    });
  },
}));

export default useStore;

import * as z from "zod";

export const MovieDraft = z.object({
  title: z.string().nullable(),
  overview: z.string().nullable(),
  poster_path: z.string().nullable(),
  popularity: z.number().nullable(),
});

export const MovieSchema = MovieDraft.extend({
  id: z.number(),
});

export const MoviesSchema = z.array(MovieSchema);

export type MovieDraftType = z.infer<typeof MovieDraft>;
export type MovieType = z.infer<typeof MovieSchema>;

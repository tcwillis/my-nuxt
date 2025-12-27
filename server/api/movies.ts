import { z } from "zod";

const movieResultSchema = z.object({
  adult: z.boolean().default(true),
  backdrop_path: z.string().nullable().optional(),
  genre_ids: z.array(z.number().int()).optional().default([]),
  id: z.number().int().default(0),
  original_language: z.string().optional(),
  original_title: z.string().optional(),
  overview: z.string().optional(),
  popularity: z.number().default(0),
  poster_path: z.string().nullable().optional(),
  release_date: z.string().optional(),
  title: z.string().optional(),
  video: z.boolean().default(true),
  vote_average: z.number().default(0),
  vote_count: z.number().int().default(0),
});

export const discoverMovieSchema = z.object({
  page: z.number().int().default(0),
  results: z.array(movieResultSchema).default([]),
  total_pages: z.number().int().default(0),
  total_results: z.number().int().default(0),
});

export type DiscoverMovie = z.infer<typeof discoverMovieSchema>;
export type MovieResult = z.infer<typeof movieResultSchema>;

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);

  const url =
    "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc";
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${config.tmdbReadApiKey}`,
    },
  } as const;

  return $fetch(url, options);
});

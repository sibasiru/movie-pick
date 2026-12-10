import type { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "귀공자",
    genre: "액션",
    ageRating: "over",
    status: "상영종료",
  },
  {
    id: 2,
    title: "시동",
    genre: "코미디",
    ageRating: "12",
    status: "상영종료",
  },
  {
    id: 3,
    title: "부산행",
    genre: "호러",
    ageRating: "15",
    status: "상영종료",
    director: "연상호",
    releaseYear: 2016,
    runtime: 118,
  },
  {
    id: 4,
    title: "극한직업", // 2019
    genre: "코미디",
    ageRating: "15",
    status: "상영종료",
  },
];

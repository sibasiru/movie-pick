export type Genre = "액션" | "코미디" | "호러";
export type AgeRating = "전체" | "12" | "15" | "over";
export type ShowStatus = "상영예정" | "상영중" | "상영종료";
export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";

export type Movie = {
  id: number;
  title: string;
  genre: Genre;
  ageRating: AgeRating;
  status: ShowStatus;
  director?: string;
  releaseYear?: number;
  runtime?: number;
};

export type CastMember = {
  id: number;
  movieId: number;
  name: string;
  role: string;
};

export type Review = {
  id: number;
  movieId: number;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
};

export type ReviewInput = {
  author: string;
  rating: number;
  content: string;
};

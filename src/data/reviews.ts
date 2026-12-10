import type { Review } from "../types";

export const reviews: Review[] = [
  {
    id: 1,
    movieId: 3,
    author: "좀비매니아",
    rating: 5,
    content: "한국 좀비 영화의 기준! 끝까지 긴장감이 넘쳐요.",
    createdAt: "2016-07-21",
  },
  {
    id: 2,
    movieId: 3,
    author: "눈물주의",
    rating: 5,
    content: "무서운데 결말에서 펑펑 울었습니다.",
    createdAt: "2016-07-24",
  },
  {
    id: 3,
    movieId: 3,
    author: "기차여행러",
    rating: 4,
    content: "좁은 기차 안이라 더 숨 막혀요. 마동석 배우 활약이 최고!",
    createdAt: "2016-07-30",
  },
];

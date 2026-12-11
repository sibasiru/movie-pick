import type { Movie } from "../types";

type MovieInfoProps = {
  movies: Movie[];
};
function movieInfo({ movies }: MovieInfoProps) {
  return (
    <section id="movies" className="bg-gradient-to-b from-[#1a1f35] to-[#050817] border-b border-[#252b3b]">
      <div className="max-w-[952px] mx-auto px-5 pt-14 pb-12">
        <div className="flex gap-2 mt-4">
          <span className="px-3 py-1 rounded-full bg-[#e8741c] text-white text-xs font-bold">
            {movies[2].ageRating}세
          </span>
          <span className="px-3 py-1 rounded-full border border-[#252b3b] bg-[#0d1222] text-[#8a91a8] text-xs font-semibold">
            {movies[2].status}
          </span>
        </div>

        <h1 className="mt-4 text-5xl font-extrabold text-white tracking-tight">{movies[2].title}</h1>
        <p className="mt-3 text-[#cbd0df]">
          {movies[2].releaseYear} - {movies[2].genre} - {movies[2].runtime}분
        </p>
        <p className="mt-1 text-sm text-[#8a91a8]">
          감독 <span className="text-[#ffbd35] font-semibold">{movies[2].director}</span>
        </p>
      </div>
    </section>
  );
}
export default movieInfo;

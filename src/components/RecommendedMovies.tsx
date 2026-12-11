import type { Movie } from "../types";

type RecommendedMoivesProps = {
  movies: Movie[];
};

const cardClass =
  "flex flex-col justify-end gap-1 h-40 p-5 rounded-xl bg-gradient-to-br from-[#1a1f35] to-[#0d1222] border border-[#252b3b] hover:border-[#ffbd35] transition-colors";

function recommendedMovies({ movies }: RecommendedMoivesProps) {
  return (
    <section className="max-w-[952px] mx-auto px-5 py-10 pb-16">
      <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-[#ffbd35] pl-3">함께 보면 좋은 영화</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={cardClass}>
          <p className="text-lg font-bold text-white">{movies[0].title}</p>
          <p className="text-sm text-[#8a91a8]">{movies[0].genre}</p>
        </div>

        <div className={cardClass}>
          <p className="text-lg font-bold text-white">{movies[1].title}</p>
          <p className="text-sm text-[#8a91a8]">{movies[1].genre}</p>
        </div>

        <div className={cardClass}>
          <p className="text-lg font-bold text-white">{movies[3].title}</p>
          <p className="text-sm text-[#8a91a8]">{movies[3].genre}</p>
        </div>
      </div>
    </section>
  );
}
export default recommendedMovies;

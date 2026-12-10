import { reviews } from "../data/reviews";

const cardClass = "flex flex-col gap-2 p-5 rounded-xl bg-[#0d1222] border border-[#252b3b]";

function reviewList() {
  return (
    <section id="reviews" className="max-w-[952px] mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white border-l-4 border-[#ffbd35] pl-3">관객 리뷰 </h2>
        <span className="px-3 py-1 rounded-full bg-[#ffbd35]/10 text-[#ffbd35] text-sm font-bold">
          ★ 평균 {(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(2)}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <span className={cardClass}>
          <p className="text-[#ffbd35] font-bold">★ {reviews[0].rating}</p>
          <p className="text-[#cbd0df] leading-relaxed">{reviews[0].content}</p>
          <p className="text-sm text-[#8a91a8]">{reviews[0].author}</p>
        </span>
        <span className={cardClass}>
          <p className="text-[#ffbd35] font-bold">★ {reviews[1].rating}</p>
          <p className="text-[#cbd0df] leading-relaxed">{reviews[1].content}</p>
          <p className="text-sm text-[#8a91a8]">{reviews[1].author}</p>
        </span>
        <span className={cardClass}>
          <p className="text-[#ffbd35] font-bold">★ {reviews[2].rating}</p>
          <p className="text-[#cbd0df] leading-relaxed">{reviews[2].content}</p>
          <p className="text-sm text-[#8a91a8]">{reviews[2].author}</p>
        </span>
      </div>
    </section>
  );
}
export default reviewList;

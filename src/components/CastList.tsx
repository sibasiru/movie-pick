import { castMembers } from "../data/castMembers";

const cardClass = "flex flex-col items-center gap-1 p-5 rounded-xl bg-[#0d1222] border border-[#252b3b]";
const avatarClass =
  "w-14 h-14 mb-2 rounded-full bg-[#252b3b] grid place-items-center text-lg font-bold text-[#ffbd35]";

function castList() {
  return (
    <section id="castMembers" className="max-w-[952px] mx-auto px-5 py-10">
      <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-[#ffbd35] pl-3">출연진</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className={cardClass}>
          <span className={avatarClass}>{castMembers[0].name[0]}</span>
          <span className="font-semibold text-white">{castMembers[0].name}</span>
          <span className="text-sm text-[#8a91a8]">{castMembers[0].role} 역</span>
        </div>
        <div className={cardClass}>
          <span className={avatarClass}>{castMembers[1].name[0]}</span>
          <span className="font-semibold text-white">{castMembers[1].name}</span>
          <span className="text-sm text-[#8a91a8]">{castMembers[1].role} 역</span>
        </div>
        <div className={cardClass}>
          <span className={avatarClass}>{castMembers[2].name[0]}</span>
          <span className="font-semibold text-white">{castMembers[2].name}</span>
          <span className="text-sm text-[#8a91a8]">{castMembers[2].role} 역</span>
        </div>
      </div>
    </section>
  );
}
export default castList;

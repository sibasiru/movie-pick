function Header() {
  return (
    <header className="sticky top-0 z-10 bg-[#050817]/90 backdrop-blur border-b border-[#252b3b]">
      <div className="max-w-[952px] h-[58px] mx-auto px-5 flex justify-between items-center">
        {/* 로고 */}
        <h1 className="text-[#ffbd35] text-[22px] font-bold tracking-wide">MOVIE PICK</h1>

        {/* 메뉴 */}
        <nav className="flex gap-5">
          <a href="#movies" className="text-[#cbd0df] text-sm no-underline hover:text-[#ffbd35] transition-colors">
            소개
          </a>
          <a href="#castMembers" className="text-[#cbd0df] text-sm no-underline hover:text-[#ffbd35] transition-colors">
            출연진
          </a>
          <a href="#reviews" className="text-[#cbd0df] text-sm no-underline hover:text-[#ffbd35] transition-colors">
            리뷰
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;

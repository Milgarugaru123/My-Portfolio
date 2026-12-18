import Link from "next/link";

const Header = () => {
  return (
    <>
      <header
        className={`w-full h-fit sticky top-0 border-b border-gray-200 bg-[#ffffff]`}
      >
        <nav
          className={`w-full max-w-5xl flex justify-between items-center px-5 py-3 mx-auto`}
        >
          <Link href={`/`} className={`flex items-center gap-x-2`}>
            <div
              className={`text-sm text-white font-bold h-7 aspect-square bg-black rounded-lg flex justify-center items-center`}
            >
              day
            </div>
            <div className={`text-base text-black font-semibold`}>
              Todo w/ 달력
            </div>
          </Link>
          <div className={`h-fit flex items-center`}>login</div>
        </nav>
      </header>
    </>
  );
};

export default Header;

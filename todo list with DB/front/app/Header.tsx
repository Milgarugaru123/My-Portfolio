"use client";

import Loggedin from "@/src/Loggedin";
import Login from "@/src/Login";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Header = () => {
  const [isLoggedin, setIsLoggedIn] = useState<boolean>(false);
  const router = useRouter();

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
          <div className={`w-1/2 h-fit text-sm flex justify-end gap-x-3`}>
            {isLoggedin ? (
              <Loggedin
                func={() => {
                  setIsLoggedIn((prev) => (prev = false));
                }}
              />
            ) : (
              <Login
                func={() => {
                  setIsLoggedIn((prev) => (prev = true));
                  router.push(`/`);
                  router.refresh();
                }}
              />
            )}
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;

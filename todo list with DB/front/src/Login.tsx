"use client";

import Link from "next/link";
import Btn from "./Btn";
import { useState } from "react";

type TUser = {
  id: string;
  pw: string;
};

type TLogin = {
  func: Function;
};

const Login = ({ func }: TLogin) => {
  const [userData, setUserData] = useState<TUser>({ id: ``, pw: `` });
  console.log(userData);

  return (
    <>
      <input
        type="text"
        placeholder="id"
        className={`flex-2 min-w-20 border rounded-xl px-2`}
        onChange={(e) => {
          setUserData((prev) => (prev = { ...prev, id: e.target.value }));
        }}
      />
      <input
        type="password"
        placeholder="password"
        className={`flex-2 min-w-20 border rounded-xl px-2`}
        onChange={(e) => {
          setUserData((prev) => (prev = { ...prev, pw: e.target.value }));
        }}
      />
      <Btn
        desc={`로그인`}
        func={() => {
          func();
        }}
      />
      <Link
        href={`/register`}
        className={`flex-1 rounded-lg px-3 py-1.5 font-medium text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 text-center text-nowrap ml-2`}
      >
        회원가입
      </Link>
    </>
  );
};

export default Login;

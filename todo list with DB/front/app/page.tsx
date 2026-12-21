"use client";

import Calendar from "@/src/Calendar";
import TodoBoard from "@/src/TodoBoard";
import { useState } from "react";

const Home = () => {
  const [date, setDate] = useState<string>(``);

  return (
    <>
      <div className={`h-10`}></div>
      <main className={`w-full max-w-5xl h-full flex gap-x-5 px-3 mx-auto`}>
        <section
          className={`flex-3 min-w-md h-fit rounded-2xl bg-[#ffffff] 
          shadow-sm ring-1 ring-stone-200 p-6`}
        >
          <Calendar
            func={(selDate: string) => {
              setDate((prev) => (prev = selDate));
            }}
          />
        </section>
        <section
          className={`flex-2 h-fit rounded-2xl bg-[#ffffff] 
          shadow-sm ring-1 ring-stone-200 flex flex-col p-6`}
        >
          <TodoBoard date={date} />
        </section>
      </main>
    </>
  );
};

export default Home;

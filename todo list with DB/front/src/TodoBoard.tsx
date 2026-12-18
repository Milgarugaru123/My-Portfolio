"use client";

import { useState } from "react";
import Btn from "./Btn";
import Todos from "./Todos";

const TodoBoard = () => {
  const [newTodo, setNewTodo] = useState(``);

  return (
    <>
      <div className="mb-4">
        <div className={`text-xs font-semibold tabular-nums text-stone-400`}>
          YYYY-MM-DD
        </div>
        <div className={`text-xl font-bold tracking-tight`}>
          MM월 DD일 ddd요일
        </div>
        <div className={`mt-1 text-sm text-stone-500`}>
          할 일 / 끝낸 일 개수
        </div>
      </div>
      <div className={`h-11 flex gap-x-2`}>
        <div className={`flex-4 flex flex-col gap-y-1.5`}>
          <input
            type="text"
            placeholder="할 일을 적고 추가"
            className={`h-11 border border-red-400 rounded-xl px-3.5 py-2.5 outline-none placeholder:text-stone-400 focus:ring-4 focus:ring-rose-100`}
            onChange={(e) => {
              setNewTodo((prev) => (prev = e.target.value));
            }}
          />
        </div>
        <Btn desc={`추가`} func={() => {}} />
      </div>
      {newTodo.length ? (
        <></>
      ) : (
        <p className="px-1 text-sm text-rose-600 mt-1.5">할 일을 적어 주세요</p>
      )}
      <Todos />
    </>
  );
};

export default TodoBoard;

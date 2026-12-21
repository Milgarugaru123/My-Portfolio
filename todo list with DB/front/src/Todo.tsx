"use client";

import { useState } from "react";
import Btn from "./Btn";

export type TTodo = {
  id: number;
  todo: string;
  chk: boolean;
  delFunc?: Function;
};

const Todo = ({ id, todo, chk, delFunc }: TTodo) => {
  const [isDone, setIsDone] = useState<boolean>(chk);
  const [isFixing, setIsFixing] = useState<boolean>(false);
  const [todoFixed, setTodoFixed] = useState<string>(todo);

  return isFixing ? (
    <>
      <input
        type="checkbox"
        checked={isDone}
        className="size-5 shrink-0 cursor-pointer accent-emerald-600"
        onChange={() => {
          setIsDone((prev) => (prev = !prev));
        }}
      />
      <input
        type="text"
        value={todoFixed}
        className="ml-1 min-w-0 flex-5 rounded-lg border border-stone-900 px-2.5 py-1.5 outline-none focus:ring-4 focus:ring-stone-100"
        onChange={(e) => {
          setTodoFixed((prev) => (prev = e.target.value));
        }}
      />
      <div className={`h-8 flex-3 flex gap-x-2`}>
        <Btn
          desc={`저장`}
          func={() => {
            setIsFixing((prev) => (prev = false));
          }}
        />
        <Btn
          desc={`취소`}
          neg={true}
          func={() => {
            setIsFixing((prev) => (prev = false));
            setTodoFixed((prev) => (prev = todo));
          }}
        />
      </div>
    </>
  ) : (
    <>
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={isDone}
          className="size-5 shrink-0 cursor-pointer accent-emerald-600"
          onChange={() => {
            setIsDone((prev) => (prev = !prev));
          }}
        />
        <span
          className={`truncate ${isDone ? `text-stone-400 line-through` : ``}`}
        >
          {todo}
        </span>
      </label>
      <button
        type="button"
        aria-label="고치기"
        className="grid size-8 shrink-0 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-700"
        onClick={() => {
          setIsFixing((prev) => (prev = true));
        }}
      >
        ✎
      </button>
      <button
        type="button"
        aria-label="지우기"
        className="grid size-8 shrink-0 place-items-center rounded-lg text-stone-400 hover:bg-rose-50 hover:text-rose-600"
        onClick={() => {
          delFunc(id);
        }}
      >
        ✕
      </button>
    </>
  );
};

export default Todo;

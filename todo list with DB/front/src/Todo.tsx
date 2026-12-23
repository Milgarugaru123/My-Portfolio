"use client";

import { useState } from "react";
import Btn from "./Btn";

export type TTodo = {
  id: number;
  todo: string;
  chk: boolean;
  upFunc: Function;
  isInFetch: boolean;
};

const Todo = ({ id, todo, chk, upFunc, isInFetch }: TTodo) => {
  const [isDone, setIsDone] = useState<boolean>(chk);
  const [isFixing, setIsFixing] = useState<boolean>(false);
  const [todoFixed, setTodoFixed] = useState<string>(todo);

  return isInFetch ? (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 sm:p-6">
      <p className="mb-2 text-xs font-semibold text-stone-400">불러오는 중</p>
      <ul className="animate-pulse divide-y divide-stone-100" aria-busy="true">
        <li className="flex items-center gap-3 py-3">
          <span className="size-5 rounded bg-stone-200"></span>
          <span className="h-4 w-2/3 rounded bg-stone-200"></span>
        </li>
        <li className="flex items-center gap-3 py-3">
          <span className="size-5 rounded bg-stone-200"></span>
          <span className="h-4 w-1/2 rounded bg-stone-200"></span>
        </li>
        <li className="flex items-center gap-3 py-3">
          <span className="size-5 rounded bg-stone-200"></span>
          <span className="h-4 w-3/4 rounded bg-stone-200"></span>
        </li>
      </ul>
    </div>
  ) : isFixing ? (
    <>
      <input
        type="checkbox"
        checked={isDone}
        className="size-5 shrink-0 cursor-pointer accent-emerald-600"
        onChange={async (e) => {
          setIsDone((prev) => (prev = !prev));
          await fetch(`http://localhost:3001/api/todolists/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chk: e.target.checked }),
          });
          upFunc();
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
          func={async () => {
            setIsFixing((prev) => (prev = false));
            await fetch(
              `http://localhost:3001/api/todolists/${id}/${todoFixed}`,
              {
                method: "PATCH",
              },
            );
            upFunc();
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
          onChange={async (e) => {
            setIsDone((prev) => (prev = !prev));
            await fetch(`http://localhost:3001/api/todolists/${id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ chk: e.target.checked }),
            });
            upFunc();
          }}
        />
        <span
          className={`truncate text-wrap ${isDone ? `text-stone-400 line-through` : ``}`}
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
        onClick={async () => {
          await fetch(`http://localhost:3001/api/todolists/${id}`, {
            method: "DELETE",
          });
          upFunc();
        }}
      >
        ✕
      </button>
    </>
  );
};

export default Todo;

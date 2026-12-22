"use client";

import { useEffect, useState } from "react";
import Btn from "./Btn";

export type TTodo = {
  isUpdated: boolean;
  id: number;
  todo: string;
  chk: boolean;
  upFunc: Function;
};

const Todo = ({ isUpdated, id, todo, chk, upFunc }: TTodo) => {
  const [isDone, setIsDone] = useState<boolean>(chk);
  const [isFixing, setIsFixing] = useState<boolean>(false);
  const [todoFixed, setTodoFixed] = useState<string>(todo);

  return isFixing ? (
    <>
      <input
        type="checkbox"
        // checked={isDone}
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

"use client";

import { useState } from "react";
import Todo, { TTodo } from "./Todo";

const test: TTodo[] = [
  { id: 1, todo: `test`, chk: false },
  { id: 2, todo: `test2`, chk: false },
  { id: 3, todo: `test4`, chk: false },
  { id: 4, todo: `test10`, chk: true },
  { id: 5, todo: `안녕 나는 밥이야`, chk: false },
];

const Todos = () => {
  const [newTest, setNewTest] = useState<TTodo[]>(test);

  return (
    <ul className={`divide-y divide-stone-100 flex flex-col gap-y-2 mt-2`}>
      {newTest.length ? (
        newTest.map((todo) => {
          return (
            <li key={todo.id} className={`flex items-center gap-x-2 py-3`}>
              <Todo
                id={todo.id}
                todo={todo.todo}
                chk={todo.chk}
                delFunc={(id: number) => {
                  setNewTest((prev) =>
                    prev
                      .map((x) => {
                        if (x.id === id) return null;
                        else return x;
                      })
                      .filter((x) => x !== null),
                  );
                }}
              />
            </li>
          );
        })
      ) : (
        <>
          <div className={`py-8 text-center`}>
            <div
              className={`mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-stone-100 text-xl`}
            >
              🗓️
            </div>
            <p className={`font-semibold`}>이날은 할 일이 없어요</p>
            <p className={`mt-1 text-sm text-stone-500`}>
              위 칸에 적고 '추가' 버튼을 눌러요
            </p>
          </div>
        </>
      )}
    </ul>
  );
};

export default Todos;

"use client";

import { useState } from "react";
import Todo from "./Todo";

const test = [
  { id: 1, todo: `test`, chk: false },
  { id: 2, todo: `test2`, chk: false },
  { id: 3, todo: `test4`, chk: false },
  { id: 4, todo: `test10`, chk: true },
  { id: 5, todo: `안녕 나는 밥이야`, chk: false },
];

const Todos = () => {
  const [newTest, setNewtest] = useState(test);

  return (
    <ul className={`divide-y divide-stone-100 flex flex-col gap-y-2 mt-2`}>
      {newTest.map((todo) => {
        return (
          <li key={todo.id} className={`flex items-center gap-x-2 py-3`}>
            <Todo
              id={todo.id}
              todo={todo.todo}
              chk={todo.chk}
              delFunc={(id: number) => {
                setNewtest((prev) =>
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
      })}
    </ul>
  );
};

export default Todos;

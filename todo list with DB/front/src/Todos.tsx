"use client";

import { useEffect, useState } from "react";
import Todo, { TTodo } from "./Todo";

type TTodos = { todos: TTodo[]; upFunc: Function };

const Todos = ({ todos, upFunc }: TTodos) => {
  const [todoList, setTodoList] = useState<TTodo[]>(todos);
  const [isInFetch, setIsInFetch] = useState<boolean>(true);

  useEffect(() => {
    setTodoList((prev) => (prev = todos));
    setIsInFetch((prev) => (prev = false));
  }, [todos]);
  // console.log(todoList);

  return (
    <ul className={`divide-y divide-stone-100 flex flex-col gap-y-2 mt-2`}>
      {todoList.length ? (
        todoList.map((todo) => {
          return (
            <li key={todo.id} className={`flex items-center gap-x-2 py-3`}>
              <Todo
                id={todo.id}
                todo={todo.todo}
                chk={todo.chk}
                upFunc={() => {
                  upFunc();
                }}
                isInFetch={isInFetch}
              />
            </li>
          );
        })
      ) : (
        <>
          <div
            className={`w-full aspect-square py-8 flex flex-col justify-center items-center`}
          >
            <div
              className={`mb-3 grid size-12 place-items-center rounded-2xl bg-stone-100 text-xl`}
            >
              🗓️
            </div>
            <p className={`font-semibold`}>이날은 할 일이 없어요</p>
            <p className={`mt-1 text-sm text-stone-500`}>
              위 칸에 할 일을 적고 '추가' 버튼을 눌러요
            </p>
          </div>
        </>
      )}
    </ul>
  );
};

export default Todos;

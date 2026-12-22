"use client";

import { useEffect, useState } from "react";
import Btn from "./Btn";
import Todos from "./Todos";
import { dayTitle } from "@/lib/calendar";
import { TTodo } from "./Todo";
import { TTodoFin } from "./CalendarDate";

type TTodoBoard = { isUpdated: boolean; date: string; upFunc: Function };

const TodoBoard = ({ isUpdated, date, upFunc }: TTodoBoard) => {
  const [newTodo, setNewTodo] = useState<string>(``);
  const [todoFin, setTodoFin] = useState<TTodoFin>({ total: 0, finished: 0 });
  const [todoList, setTodoList] = useState<TTodo[]>([]);
  const [isBtnClicked, setIsBtnClicked] = useState<boolean>(false);

  useEffect(() => {
    const fetchTodos = async () => {
      const userId = 1; //임시
      const data = await fetch(
        `http://localhost:3001/api/todolists/${userId}/${date}`,
        {
          credentials: "include",
        },
      )
        .then((res) => res.json())
        .then((res) => res.data);
      // console.log(data);
      setTodoList(
        (prev: TTodo[]) =>
          (prev = data.map((x: any): any => {
            return (x = { id: x.id, todo: x.content, chk: x.isdone });
          })),
      );
      setTodoFin((prev: TTodoFin) => {
        return (prev = {
          total: data.length,
          finished: data.filter((x: any) => x.isdone).length,
        });
      });
    };
    fetchTodos();
  }, [date, isUpdated]);
  // console.log(todoList);

  return (
    <>
      <div className="mb-4">
        <div className={`text-xs font-semibold tabular-nums text-stone-400`}>
          {date}
        </div>
        <div className={`text-xl font-bold tracking-tight`}>
          {date ? dayTitle(date) : `○월 ○일 ○요일`}
        </div>
        <div className={`mt-1 text-sm text-stone-500`}>
          {date
            ? todoFin.total
              ? todoFin.total === todoFin.finished
                ? `오늘 할 일 전부 끝!`
                : `총 ${todoFin.total}개 / ${todoFin.finished}개 끝냄`
              : `오늘은 쉬는 날~`
            : `할 일 개수 / 끝낸 일 개수`}
        </div>
      </div>
      <div className={`h-11 flex gap-x-2`}>
        <div className={`flex-4 flex flex-col gap-y-1.5`}>
          <input
            type="text"
            value={newTodo}
            placeholder="할 일을 적고 추가"
            className={`h-11 border rounded-xl px-3.5 py-2.5 outline-none placeholder:text-stone-400 focus:ring-4 ${newTodo.length === 0 && isBtnClicked ? `border-red-400 focus:ring-rose-100` : `focus:ring-stone-100`}`}
            onChange={(e) => {
              setNewTodo((prev) => (prev = e.target.value));
              setIsBtnClicked((prev) => (prev = false));
            }}
          />
        </div>
        <Btn
          desc={`추가`}
          func={async () => {
            if (newTodo) {
              await fetch(`http://localhost:3001/api/todolists`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: newTodo, date, userId: 1 }),
              });
              setNewTodo((prev) => (prev = ``));
              upFunc();
            } else {
              setIsBtnClicked((prev) => (prev = true));
            }
          }}
        />
      </div>
      {newTodo.length === 0 && isBtnClicked ? (
        <p className="px-1 text-sm text-rose-600 mt-1.5">할 일을 적어 주세요</p>
      ) : (
        <></>
      )}
      <Todos
        isUpdated={isUpdated}
        todos={todoList}
        upFunc={() => {
          upFunc();
        }}
      />
    </>
  );
};

export default TodoBoard;

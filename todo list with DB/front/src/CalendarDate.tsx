"use client";

import { DayCell } from "@/lib/calendar";
import { useEffect, useState } from "react";

export type TTodoFin = { total: number; finished: number };

type TCalDate = {
  isUpdated: boolean;
  grid: DayCell;
  today: string;
  selFunc: Function;
  selDate: string;
};

const CalendarDate = ({
  isUpdated,
  grid,
  today,
  selFunc,
  selDate,
}: TCalDate) => {
  const [todoFin, setTodoFin] = useState<TTodoFin>({ total: 0, finished: 0 });

  useEffect(() => {
    const fetchTodos = async () => {
      const userId = 1; //임시
      const data = await fetch(
        `http://localhost:3001/api/todolists/${userId}/${grid.date}`,
        {
          credentials: "include",
        },
      )
        .then((res) => res.json())
        .then((res) => res.data);
      setTodoFin((prev: TTodoFin) => {
        return (prev = {
          total: data.length,
          finished: data.filter((x: any) => x.isdone).length,
        });
      });
    };
    fetchTodos();
  }, [isUpdated]);

  return (
    <button
      type="button"
      className={`flex h-14 flex-col items-center gap-1 rounded-xl pt-1.5 ${grid.inMonth ? (grid.date == selDate ? `bg-stone-900  text-white` : `hover:bg-stone-100 cursor-pointer`) : `text-stone-300 hover:bg-stone-50`} sm:h-20`}
      onClick={() => {
        selFunc();
      }}
    >
      <span
        className={`grid size-7 place-items-center rounded-full text-sm ${grid.date == selDate ? `font-bold` : ``} ${grid.inMonth ? (grid.date == today ? `bg-orange-500 font-bold text-white` : grid.weekday === 0 ? `text-rose-500` : grid.weekday === 6 ? `text-sky-600` : ``) : grid.date == today ? `bg-orange-300 font-bold text-white` : ``}`}
      >
        {grid.day}
      </span>
      {grid.inMonth && todoFin.total ? (
        <span
          className={`rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${todoFin.total === todoFin.finished ? `bg-emerald-100 text-emerald-700` : grid.date == selDate ? `bg-white/15 text-white` : `bg-stone-100 text-stone-600`}`}
        >
          {todoFin.finished}/{todoFin.total}
        </span>
      ) : (
        <></>
      )}
    </button>
  );
};

export default CalendarDate;

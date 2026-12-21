"use client";

import { DayCell, getMonthGrid, shiftMonth, todayString } from "@/lib/calendar";
import { useEffect, useState } from "react";
import CalendarDate, { TTodoFin } from "./CalendarDate";

const WEEKDAYS = [`일`, `월`, `화`, `수`, `목`, `금`, `토`];

const list: TTodoFin[] = Array(42)
  .fill(0)
  .map((x, i) => {
    const total = i % 3;
    if (total)
      return (x = { total, finished: Math.floor(i / 2) % (total + 1) });
    else return (x = { total, finished: undefined });
  });

type TCal = { func: Function };

const Calendar = ({ func }: TCal) => {
  const [today, setToday] = useState<string>(``);
  const [curDate, setCurDate] = useState<{ year: number; month: number }>({
    year: 0,
    month: 0,
  });
  const [calGrid, setCalGrid] = useState<DayCell[]>(
    getMonthGrid(curDate.year, curDate.month),
  );
  const [isSelected, setIsSelected] = useState<string>(``);

  useEffect(() => {
    setToday((prev) => (prev = todayString()));
  }, []);

  useEffect(() => {
    setIsSelected((prev) => (prev = today));
    setCurDate(
      (prev) =>
        (prev = { year: +today.slice(0, 4), month: +today.slice(5, 7) }),
    );
  }, [today]);

  useEffect(() => {
    setCalGrid((prev) => (prev = getMonthGrid(curDate.year, curDate.month)));
  }, [curDate]);

  useEffect(() => {
    func(isSelected);
  }, [isSelected]);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">
          {curDate.year}년 {curDate.month}월
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="이전 달"
            className="grid size-9 place-items-center rounded-lg text-xl text-stone-500 hover:bg-stone-100"
            onClick={() => {
              setCurDate(
                (prev) => (prev = shiftMonth(prev.year, prev.month, -1)),
              );
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50"
            onClick={() => {
              setIsSelected((prev) => (prev = today));
              setCurDate(
                (prev) =>
                  (prev = {
                    year: +today.slice(0, 4),
                    month: +today.slice(5, 7),
                  }),
              );
            }}
          >
            오늘
          </button>
          <button
            type="button"
            aria-label="다음 달"
            className="grid size-9 place-items-center rounded-lg text-xl text-stone-500 hover:bg-stone-100"
            onClick={() => {
              setCurDate(
                (prev) => (prev = shiftMonth(prev.year, prev.month, 1)),
              );
            }}
          >
            ›
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-xs font-semibold text-stone-400">
        {WEEKDAYS.map((week) => {
          return (
            <div
              key={week}
              className={`py-2 ${week == `일` ? `text-rose-500` : week == `토` ? `text-sky-600` : ``}`}
            >
              {week}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calGrid.map((grid, i) => {
          return (
            <CalendarDate
              key={grid.date}
              grid={grid}
              today={today}
              todoFin={list[i]}
              selFunc={() => {
                if (grid.inMonth) setIsSelected((prev) => (prev = grid.date));
              }}
              selDate={isSelected}
            />
          );
        })}
      </div>

      {/* 범례 */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-stone-100 pt-4 text-xs text-stone-500">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-orange-500"></span>오늘
        </span>
        <span className="flex items-center gap-1.5">
          <span className="rounded-full bg-stone-100 px-1.5 font-semibold tabular-nums text-stone-600">
            1/3
          </span>
          끝낸 것 / 전체
        </span>
        <span className="flex items-center gap-1.5">
          <span className="rounded-full bg-emerald-100 px-1.5 font-semibold tabular-nums text-emerald-700">
            2/2
          </span>
          다 끝낸 날
        </span>
      </div>
    </>
  );
};

export default Calendar;

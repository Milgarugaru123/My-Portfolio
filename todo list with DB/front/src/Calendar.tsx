"use client";

import { getMonthGrid, todayString } from "@/lib/calendar";
import { useEffect, useState } from "react";

const WEEKDAYS = [`일`, `월`, `화`, `수`, `목`, `금`, `토`];

const list = Array(42)
  .fill(0)
  .map((x, i) => {
    const total = i % 3;
    if (total)
      return (x = { total, finished: Math.floor(i / 2) % (total + 1) });
    else return (x = { total, finished: undefined });
  });
console.log(list);

const Calendar = () => {
  const [today, setToday] = useState<string>(``);
  const [calGrid, setCalGrid] = useState(getMonthGrid(2026, 12));
  const [isSelected, setIsSelected] = useState<string>(``);

  useEffect(() => {
    setToday((prev) => {
      return todayString();
    });
  }, []);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">YYYY년 MM월</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="이전 달"
            className="grid size-9 place-items-center rounded-lg text-xl text-stone-500 hover:bg-stone-100"
          >
            ‹
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50"
          >
            오늘
          </button>
          <button
            type="button"
            aria-label="다음 달"
            className="grid size-9 place-items-center rounded-lg text-xl text-stone-500 hover:bg-stone-100"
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

      {/* 칸 42개 = getMonthGrid(2026, 12). 칸 모양은 여섯 가지뿐이다:
           ① 앞뒤 달(흐림)  ② 보통  ③ 일 · 토 글자색  ④ 오늘(주황 동그라미)  ⑤ 고른 날(검정)  ⑥ 숫자 뱃지 — 보통 회색, 다 끝낸 날 초록 */}
      <div className="grid grid-cols-7 gap-1">
        {calGrid.map((grid, i) => {
          return (
            <button
              key={grid.date}
              type="button"
              className={`flex h-14 flex-col items-center gap-1 rounded-xl pt-1.5 ${grid.inMonth ? `hover:bg-stone-100` : `text-stone-300 hover:bg-stone-50`} sm:h-20`}
              onClick={() => {
                setIsSelected((prev) => (prev = grid.date));
              }}
            >
              <span
                className={`grid size-7 place-items-center rounded-full text-sm ${grid.inMonth ? (grid.date == today ? `bg-orange-500 font-bold text-white` : grid.weekday === 0 ? `text-rose-500` : grid.weekday === 6 ? `text-sky-600` : ``) : grid.date == today ? `bg-orange-300 font-bold text-white` : ``}`}
              >
                {grid.day}
              </span>
              {grid.inMonth && list[i].total ? (
                <span
                  className={`rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${list[i].total === list[i].finished ? `bg-emerald-100 text-emerald-700` : `bg-stone-100 text-stone-600`}`}
                >
                  {list[i].finished}/{list[i].total}
                </span>
              ) : (
                <></>
              )}
            </button>
          );
        })}

        {/* ⑤ 고른 날 */}
        <button
          type="button"
          aria-pressed="true"
          className="flex h-14 flex-col items-center gap-1 rounded-xl bg-stone-900 pt-1.5 text-white sm:h-20"
        >
          <span className="grid size-7 place-items-center rounded-full text-sm font-bold">
            18
          </span>
          <span className="rounded-full bg-white/15 px-1.5 text-[11px] font-semibold tabular-nums text-white">
            1/3
          </span>
        </button>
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

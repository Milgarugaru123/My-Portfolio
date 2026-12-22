"use client";

type TBtn = {
  desc: string;
  neg?: boolean;
  func?: Function;
};

const Btn = ({ desc, neg = false, func }: TBtn) => {
  return (
    <>
      <button
        className={`flex-1 text-sm font-semibold shrink-0 rounded-xl ${neg ? `text-stone-500 hover:bg-stone-100` : `bg-stone-900 text-white hover:bg-stone-700`} disabled:opacity-40 cursor-pointer text-nowrap`}
        onClick={(e) => {
          if (func) func(e);
        }}
      >
        {desc}
      </button>
    </>
  );
};

export default Btn;

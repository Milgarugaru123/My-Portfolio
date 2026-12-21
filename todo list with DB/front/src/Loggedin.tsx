import Btn from "./Btn";

type TLogin = {
  func: Function;
};

const Loggedin = ({ func }: TLogin) => {
  return (
    <>
      <div
        className={`h-8 flex-5 text-stone-500 flex justify-end items-center`}
      >
        <span>{`email@naver.com`}</span>
      </div>
      <Btn
        desc={`로그아웃`}
        func={() => {
          func();
        }}
        neg={true}
      />
    </>
  );
};

export default Loggedin;

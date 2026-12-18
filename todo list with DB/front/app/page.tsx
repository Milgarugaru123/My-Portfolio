import Calendar from "@/src/Calendar";
import TodoBoard from "@/src/TodoBoard";

const Home = () => {
  return (
    <>
      <div className={`h-10`}></div>
      <main className={`w-full max-w-5xl h-full flex gap-x-5 px-3 mx-auto`}>
        <section
          className={`flex-3 h-fit rounded-2xl bg-[#ffffff] 
          shadow-sm ring-1 ring-stone-200 p-6`}
        >
          <Calendar />
        </section>
        <section
          className={`flex-2 h-fit rounded-2xl bg-[#ffffff] 
          shadow-sm ring-1 ring-stone-200 flex flex-col p-6`}
        >
          <TodoBoard />
        </section>
      </main>
    </>
  );
};

export default Home;

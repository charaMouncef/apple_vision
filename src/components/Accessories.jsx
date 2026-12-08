import { accessories } from "../constants";

export default function Accessories() {
  return (
    <section className="bg-white flex flex-col relative mt-[9vh] p-6 m-6 rounded-2xl overflow-x-hidden">
      <h1 className="text-black text-4xl font-bold">
        What's in the box
      </h1>
      <div className="mx-auto w-full h-100 flex justify-start md:justify-between items-center gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory">
        {accessories.map((accessory, index) => (
          <div
            key={index}
            className="bg-[#f5f5f5] w-70 h-90 shrink-0 relative flex justify-center items-center rounded-2xl snap-center"
          >
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={`/${accessory.image}`}
              alt={accessory.name}
              loading="lazy"
            />
            <p className="text-black text-xl font-semibold absolute bottom-0 left-0 right-0 text-center">
              {accessory.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

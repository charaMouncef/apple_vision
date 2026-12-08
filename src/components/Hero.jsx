export default function Hero() {
  return (
    <section className="bg-[#f3f3f3] flex flex-col mt-[9vh] p-6 m-6 rounded-2xl overflow-x-hidden">
      <video
        className="mx-auto w-full max-w-150 h-100"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/videos/hero.jpg"
        loop
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <h1 className="text-black text-2xl md:text-6xl font-bold">
        Apple Vision Pro
      </h1>
      <h2 className="text-sm md:text-xl text-[#86868b] uppercase font-semibold">
        Welcome to the era of spatial computing.
      </h2>
      <div className="flex justify-between items-center">
        <p className="text-black text-lg">$3,499</p>
        <button className="bg-[#0071e3] text-lg text-white font-semibold cursor-pointer px-6 py-2 rounded-full hover:scale-105 transition-all duration-300 ease-in-out">
          Buy
        </button>
      </div>
    </section>
  );
}

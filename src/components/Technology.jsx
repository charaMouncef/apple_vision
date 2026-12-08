import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Technology() {
  const container = useRef();

  useGSAP(
    () => {
      gsap.utils.toArray("h2, h3, p").forEach((text) => {
        gsap.fromTo(
          text,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: text,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.utils.toArray(".tech-image").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section id="technology" ref={container} className="bg-black py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-xl md:text-2xl text-white font-bold text-center">
          Technology
        </p>
        <h2 className="text-3xl md:text-4xl text-white font-bold text-center mt-2">
          Innovation you can see, hear, and feel.
        </h2>

        <img
          src="/eye_tracking.jpg"
          className="tech-image mt-10 w-full aspect-2058/1022 object-cover rounded-2xl"
          alt="Eye Tracking"
          loading="lazy"
        />
        <h3 className="text-2xl md:text-3xl text-white font-bold text-center mt-12">
          Responsive, precision eye tracking.
        </h3>
        <p className="text-base md:text-lg text-[#a1a1a6] max-w-2xl mx-auto mt-4 text-center leading-relaxed">
          A high-performance eye-tracking system of{" "}
          <span className="text-white font-semibold">LEDs</span> and{" "}
          <span className="text-white font-semibold">infrared cameras</span>{" "}
          projects invisible light patterns onto each eye. This advanced system
          provides ultraprecise input, so you can accurately select elements
          just by looking at them.
        </p>

        <img
          src="/sensors_all.jpg"
          className="tech-image my-10 w-full aspect-2058/1022 object-cover rounded-2xl"
          alt="Sensor array"
          loading="lazy"
        />
        <h3 className="text-2xl md:text-3xl text-white font-bold text-center mt-12">
          A sophisticated sensor array.
        </h3>
        <p className="text-base md:text-lg text-[#a1a1a6] max-w-2xl mx-auto mt-4 text-center leading-relaxed">
          A pair of{" "}
          <span className="text-white font-semibold">
            high-resolution cameras
          </span>{" "}
          transmit over one billion pixels per second to the displays so you can
          see the world around you clearly. The system also helps deliver{" "}
          <span className="text-white font-semibold">
            precise head and hand tracking
          </span>{" "}
          and{" "}
          <span className="text-white font-semibold">real-time 3D mapping</span>
          , all while understanding your hand gestures from a wide range of
          positions.
        </p>

        <img
          src="/sensors_chips.jpg"
          className="tech-image mt-10 w-full aspect-2058/1022 object-cover rounded-2xl"
          alt="Dual-chip performance"
          loading="lazy"
        />
        <h3 className="text-2xl md:text-3xl text-white font-bold text-center mt-12">
          Revolutionary dual-chip performance. Now powered by M5.
        </h3>
        <p className="hidden md:block text-base md:text-lg text-[#a1a1a6] max-w-2xl mx-auto mt-4 text-center leading-relaxed">
          Apple Vision Pro makes a giant leap in chip performance with the new{" "}
          <span className="text-white font-semibold">M5</span>. It
          simultaneously runs visionOS, executes advanced computer vision
          algorithms, and delivers stunning graphics. And the{" "}
          <span className="text-white font-semibold">R1</span> chip is
          specifically dedicated to process input from the cameras, sensors, and
          microphones, streaming images to the displays within 12 milliseconds —
          for a virtually lag-free, real-time view of the world. With the extra
          power and efficiency provided by M5, Apple Vision Pro delivers even
          more incredible spatial experiences.
        </p>
        <p className="md:hidden text-base text-[#a1a1a6] max-w-2xl mx-auto mt-4 text-center leading-relaxed">
          Powered by the new{" "}
          <span className="text-white font-semibold">M5</span> chip for stunning
          graphics, and the <span className="text-white font-semibold">R1</span>{" "}
          chip for virtually lag-free, real-time views of the world.
        </p>

        <hr className="border-[#333] mt-16" />
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-16 mt-10 text-[#a1a1a6] text-center">
          <div className="flex flex-col gap-1">
            <p className="text-sm uppercase tracking-wide">Enables up to</p>
            <span className="text-white text-xl font-bold">
              120Hz refresh rate
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm uppercase tracking-wide">Renders</p>
            <span className="text-white text-xl font-bold">
              10% more pixels
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm uppercase tracking-wide">Delivers up to</p>
            <span className="text-white text-xl font-bold">
              3 hours video playback
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

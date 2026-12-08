import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import StudioLights from "./three/StudioLights";
import { Html, PresentationControls, Environment } from "@react-three/drei";
import { AppleVision } from "./model/AppleVision";

function RotatingAppleVision({ autoRotate = true }) {
  const appleVisionRef = useRef();

  useFrame((_, delta) => {
    if (autoRotate && appleVisionRef.current) {
      appleVisionRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={appleVisionRef}>
      <StudioLights />
      <AppleVision position={[0, 0.7, 0]} scale={6} />
    </group>
  );
}

export default function ProductViewer() {
  const [autoRotate, setAutoRotate] = useState(true);

  const controlsConfig = {
    snap: true,
    speed: 1,
    zoom: 1,
    polar: [-Math.PI/2, Math.PI/2],
    azimuth: [-Infinity, Infinity],
    config: { mass: 1, tension: 0, friction: 26 },
  };

  return (
    <section className="w-full h-screen flex flex-col items-center justify-between">
      <div className="text-center mt-8 z-10">
        <h2 className="text-black text-4xl md:text-6xl font-bold">
          Take a closer look
        </h2>
        <p className="text-[#86868b] text-sm md:text-lg mt-2">Drag to rotate</p>
      </div>
      <Canvas
        className="flex-1 w-full"
        camera={{ position: [-2, 0, 8], fov: 50, near: 0.1, far: 1000 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onPointerDown={() => setAutoRotate(false)}
        onPointerUp={() => setAutoRotate(true)}
        onPointerLeave={() => setAutoRotate(true)}
        onPointerCancel={() => setAutoRotate(true)}
      >
        <Suspense
          fallback={
            <Html center>
              <span className="text-black text-sm font-medium">Loading...</span>
            </Html>
          }
        >
          <PresentationControls {...controlsConfig}>
            <RotatingAppleVision autoRotate={autoRotate} />
          </PresentationControls>
        </Suspense>
      </Canvas>
    </section>
  );
}

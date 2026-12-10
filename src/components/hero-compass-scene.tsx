"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Group, MathUtils, PCFShadowMap, Vector3 } from "three";
import { AmbientMotion } from "./ambient-motion";
import { CompassSculpture } from "./compass-sculpture";

export type HeroSceneState = { idleTime: number; phase: number };
type Props = {
  state: RefObject<HeroSceneState>;
  paused: boolean;
  onReady: () => void;
  onFailure: () => void;
};

function StudioCompass({ state, paused }: Pick<Props, "state" | "paused">) {
  const sculpture = useRef<Group>(null);
  const motion = useRef({ idleTime: 0, phase: 3 });
  const { size, camera, invalidate } = useThree();
  const compact = size.width < 768;
  const cameraTarget = useMemo(() => new Vector3(0, 0.18, 0), []);

  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.set(0.15, 0.25, aspect < 0.9 ? 10.5 : 9.4);
    camera.lookAt(cameraTarget);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate, cameraTarget]);

  useFrame(() => {
    if (!sculpture.current) return;
    const progress = MathUtils.clamp(state.current.phase, 0, 1);
    const idle = state.current.idleTime;
    motion.current.idleTime = idle;
    // A small parting of the facets adds depth when the user moves down the hero.
    motion.current.phase = 3 - progress * 0.85;
    sculpture.current.position.y = 0.08 + Math.sin(idle * 0.65) * 0.075;
    sculpture.current.rotation.set(
      -0.15 + Math.sin(idle * 0.25) * 0.035,
      -0.32 + Math.sin(idle * 0.3) * 0.12 + progress * 0.24,
      -0.035 + Math.sin(idle * 0.22) * 0.025,
    );
  });

  return (
    <>
      <group ref={sculpture}>
        <CompassSculpture state={motion} compact={compact} studio />
      </group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.55, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.09} />
      </mesh>
      <AmbientMotion state={state} paused={paused} />
    </>
  );
}

function SceneLifecycle({
  onReady,
  onFailure,
}: Pick<Props, "onReady" | "onFailure">) {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    const frame = () => invalidate();
    canvas.addEventListener("webglcontextlost", lost);
    window.addEventListener("prime-axis:hero-frame", frame);
    onReady();
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      window.removeEventListener("prime-axis:hero-frame", frame);
    };
  }, [gl, invalidate, onReady, onFailure]);
  return null;
}

/** Transparent, self-contained studio scene for the integrated home-page hero. */
export default function HeroCompassScene(props: Props) {
  const compact = window.matchMedia("(max-width: 767px)").matches;
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={[1, compact ? 1.1 : 1.5]}
      camera={{ position: [0.15, 0.25, 9.4], fov: 36, near: 0.1, far: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#093d47", 0);
        gl.shadowMap.type = PCFShadowMap;
      }}
    >
      <ambientLight intensity={0.7} />
      <hemisphereLight args={["#deeff4", "#17404a", 1.1]} />
      <directionalLight
        position={[-4, 6, 7]}
        color="#e5f3f6"
        intensity={3.5}
        castShadow
        shadow-mapSize={compact ? [512, 512] : [1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0003}
        shadow-normalBias={0.015}
        shadow-radius={5}
      />
      <pointLight
        position={[4, 0, -2]}
        color="#81bdc9"
        intensity={28}
        distance={16}
      />
      <Environment resolution={compact ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={5}
          color="#eef7fa"
          position={[-4, 3, 5]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[3, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#b8e4ee"
          position={[4, 0, 2]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[2, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#e2f1f6"
          position={[0, 5, -1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 2, 1]}
        />
      </Environment>
      <StudioCompass state={props.state} paused={props.paused} />
      <SceneLifecycle onReady={props.onReady} onFailure={props.onFailure} />
    </Canvas>
  );
}

"use client";

import { AmbientMotion } from "./ambient-motion";
import { CompassSculpture, brandPalette } from "./compass-sculpture";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Group, MathUtils, Vector3, type Points } from "three";

export type FilmState = { time: number; idleTime: number };
type Props = {
  state: RefObject<FilmState>;
  onReady: () => void;
  onFailure: () => void;
  paused: boolean;
};
const smooth = (a: number, b: number, t: number) =>
  MathUtils.smoothstep(t, a, b);

function DirectionField({
  state,
  compact,
}: Pick<Props, "state"> & { compact: boolean }) {
  const assembly = useRef<Group>(null);
  const orbit = useRef<Group>(null);
  const dust = useRef<Points>(null);
  const positions = useMemo(() => {
    const count = compact ? 55 : 120;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      data[i * 3] = Math.sin(i * 17.13) * 12;
      data[i * 3 + 1] = Math.cos(i * 8.7) * 7;
      data[i * 3 + 2] = Math.sin(i * 3.74) * 8 - 4;
    }
    return data;
  }, [compact]);
  useFrame(() => {
    const { time: t, idleTime: idle } = state.current;
    if (assembly.current) {
      assembly.current.rotation.y =
        -0.22 + Math.sin(idle * 0.25) * 0.09 + Math.sin(t * 0.65) * 0.14;
      assembly.current.rotation.x = 0.06 + Math.sin(idle * 0.3) * 0.035;
      assembly.current.position.y = Math.sin(idle * 0.65) * 0.07;
    }
    if (orbit.current) {
      orbit.current.rotation.y = idle * 0.035 + t * 0.12;
      orbit.current.rotation.z = 0.28 + Math.sin(idle * 0.3) * 0.07;
    }
    if (dust.current) dust.current.rotation.y = idle * 0.009 + t * 0.01;
  });
  return (
    <>
      <group ref={assembly}>
        <CompassSculpture state={state} cinematic compact={compact} />
      </group>
      <group ref={orbit}>
        <mesh rotation={[0.95, 0.35, 0.1]}>
          <torusGeometry args={[3.35, 0.014, 8, compact ? 80 : 120]} />
          <meshStandardMaterial
            color="#5eafb7"
            metalness={0.7}
            roughness={0.24}
            transparent
            opacity={0.65}
          />
        </mesh>
        <mesh rotation={[-0.25, 0.8, -0.4]}>
          <torusGeometry args={[3.65, 0.008, 6, compact ? 80 : 120]} />
          <meshStandardMaterial
            color={brandPalette.silver}
            metalness={0.65}
            roughness={0.3}
            transparent
            opacity={0.38}
          />
        </mesh>
      </group>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#82b6be"
          size={0.017}
          transparent
          opacity={0.38}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

function CameraRig({ state, onReady, onFailure }: Props) {
  const { camera, gl, invalidate, size } = useThree();
  const target = useMemo(() => new Vector3(), []);
  const position = useMemo(() => new Vector3(), []);
  const keyframes = useMemo(
    () => [
      { t: 0, p: [0.4, 0.9, 12.8], look: [-2.55, 0.1, 0] },
      { t: 2.8, p: [4.3, 1.1, 8.3], look: [0, 0, 0] },
      { t: 6.1, p: [-3.7, 1.4, 9.3], look: [0, 0.1, 0] },
      { t: 9.3, p: [0.35, 0.4, 11.2], look: [0, 0.05, 0] },
      { t: 11.2, p: [0.1, 0.3, 12], look: [0, 0.05, 0] },
    ],
    [],
  );
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    const render = () => invalidate();
    canvas.addEventListener("webglcontextlost", lost);
    window.addEventListener("prime-axis:film-frame", render);
    onReady();
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      window.removeEventListener("prime-axis:film-frame", render);
    };
  }, [gl, invalidate, onReady, onFailure]);
  useFrame(() => {
    const t = state.current.time;
    let i = keyframes.findIndex(
      (frame, index) =>
        index < keyframes.length - 1 && t < keyframes[index + 1].t,
    );
    if (i < 0) i = keyframes.length - 2;
    const a = keyframes[i],
      b = keyframes[i + 1],
      amount = smooth(a.t, b.t, t);
    position
      .set(...(a.p as [number, number, number]))
      .lerp(new Vector3(...(b.p as [number, number, number])), amount);
    if (size.width < size.height)
      position.multiplyScalar(1.34 + smooth(2, 5, t) * 0.25);
    camera.position.copy(position);
    target
      .set(...(a.look as [number, number, number]))
      .lerp(new Vector3(...(b.look as [number, number, number])), amount);
    if (size.width < size.height) {
      target.x *= smooth(0, 3, t);
      target.y -= (1 - smooth(0, 3, t)) * 0.9;
    }
    camera.lookAt(target);
  });
  return null;
}

export default function CinematicScene(props: Props) {
  const compact = window.matchMedia("(max-width: 767px)").matches;
  return (
    <Canvas
      className="film-canvas"
      frameloop="demand"
      dpr={[1, compact ? 1.2 : 1.5]}
      camera={{ position: [0.4, 0.9, 12.8], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#082b33"]} />
      <fog attach="fog" args={["#082b33", 16, 35]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[0, 4, 8]} intensity={3.4} color="#f0ffff" />
      <spotLight
        position={[5, 7, 5]}
        color="#b5e6e9"
        intensity={95}
        angle={0.7}
        penumbra={1}
        distance={25}
      />
      <pointLight
        position={[-5, 1, -3]}
        color="#4c9aa6"
        intensity={30}
        distance={20}
      />
      <Environment resolution={compact ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          position={[0, 5, -3]}
          scale={[10, 2, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#d7f3f4"
          position={[-5, 0, 1]}
          scale={[2, 8, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={5}
          color="#c5e2e7"
          position={[4, 2, 3]}
          scale={[2, 6, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>
      <group position={[0, compact ? 0.9 : 0.1, 0]}>
        <DirectionField state={props.state} compact={compact} />
      </group>
      <AmbientMotion state={props.state} paused={props.paused} />
      <CameraRig {...props} />
    </Canvas>
  );
}

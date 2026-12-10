"use client";

import { AmbientMotion } from "./ambient-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  Group,
  MathUtils,
  Shape,
  Vector3,
  type Mesh,
  type Points,
} from "three";

export type FilmState = { time: number; idleTime: number };
type Props = {
  state: RefObject<FilmState>;
  onReady: () => void;
  onFailure: () => void;
  paused: boolean;
};
const smooth = (a: number, b: number, t: number) =>
  MathUtils.smoothstep(t, a, b);
const gold = "#d8b67b";

function BrandMark({ state }: Pick<Props, "state">) {
  const beams = useRef<Group>(null);
  const assembly = useMemo(() => {
    const shapes = [
      [
        [-1.35, -1.5],
        [-0.73, -1.5],
        [0.58, 1.5],
        [-0.04, 1.5],
      ],
      [
        [0.04, -1.5],
        [0.66, -1.5],
        [1.5, 0.42],
        [0.88, 0.42],
      ],
      [
        [-0.82, -0.72],
        [0.73, -0.72],
        [0.96, -0.2],
        [-0.59, -0.2],
      ],
    ];
    return shapes.map((vertices) => {
      const shape = new Shape();
      vertices.forEach(([x, y], i) =>
        i ? shape.lineTo(x, y) : shape.moveTo(x, y),
      );
      shape.closePath();
      return shape;
    });
  }, []);
  useFrame(() => {
    if (!beams.current) return;
    const t = state.current.time;
    const assemble = 1 - smooth(0.4, 2.8, t) + smooth(3, 6.5, t);
    beams.current.children.forEach((child, i) => {
      child.position.x = (1 - assemble) * (i - 1) * 2.6;
      child.position.y = (1 - assemble) * (i === 1 ? -1.8 : 1.5);
      child.position.z = (1 - assemble) * (i - 1) * 1.8;
      child.rotation.y = (1 - assemble) * (i - 1) * 0.8;
    });
    beams.current.rotation.y =
      -0.4 +
      smooth(0, 9, t) * 0.48 +
      Math.sin(state.current.idleTime * 0.32) * 0.12;
    beams.current.position.y =
      Math.sin(t * 0.5 + state.current.idleTime * 0.75) * 0.09;
  });
  return (
    <group ref={beams}>
      {assembly.map((shape, i) => (
        <mesh key={i} castShadow>
          <extrudeGeometry
            args={[
              shape,
              {
                depth: 0.48,
                bevelEnabled: true,
                bevelSegments: 4,
                steps: 1,
                bevelSize: 0.06,
                bevelThickness: 0.06,
                curveSegments: 12,
              },
            ]}
          />
          <meshPhysicalMaterial
            color={i === 1 ? "#e9d2aa" : gold}
            metalness={0.92}
            roughness={0.2}
            clearcoat={0.5}
            clearcoatRoughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function OrbitalAssembly({
  state,
  compact,
}: Pick<Props, "state"> & { compact: boolean }) {
  const rings = useRef<Group>(null);
  const documents = useRef<Group>(null);
  const dust = useRef<Points>(null);
  const positions = useMemo(() => {
    // Deterministic positions avoid random movement between renders or captures.
    const count = compact ? 70 : 180;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      data[i * 3] = Math.sin(i * 17.13) * 11;
      data[i * 3 + 1] = Math.cos(i * 8.7) * 6;
      data[i * 3 + 2] = Math.sin(i * 3.74) * 8 - 3;
    }
    return data;
  }, [compact]);
  useFrame(() => {
    const t = state.current.time;
    if (rings.current) {
      rings.current.rotation.y = t * 0.09 + state.current.idleTime * 0.055;
      rings.current.rotation.z =
        -0.15 + t * 0.035 + Math.sin(state.current.idleTime * 0.35) * 0.07;
      rings.current.children.forEach((child, i) => {
        child.rotation.x = MathUtils.lerp(
          1.3 + i * 0.9,
          0.18 + i * 0.45,
          smooth(2, 8, t),
        );
        child.rotation.y = MathUtils.lerp(
          -0.7 + i * 0.9,
          -0.35 + i * 0.5,
          smooth(2, 8, t),
        );
        child.scale.setScalar(MathUtils.lerp(1.35, 1, smooth(2, 8, t)));
      });
    }
    if (documents.current)
      documents.current.children.forEach((child, i) => {
        const theta =
          i * Math.PI * 0.4 + t * 0.16 + state.current.idleTime * 0.045;
        const radius = MathUtils.lerp(3.8, 6, smooth(5, 9, t));
        child.position.set(
          Math.cos(theta) * radius,
          Math.sin(theta * 1.7) * 1.2,
          Math.sin(theta) * radius - 0.5,
        );
        child.rotation.set(
          Math.sin(t * 0.25 + i + state.current.idleTime * 0.4) * 0.2,
          -theta + Math.PI / 2,
          (i % 2 ? -1 : 1) * 0.18,
        );
        child.scale.setScalar(1 - smooth(6.2, 9, t) * 0.7);
      });
    if (dust.current)
      dust.current.rotation.y = t * 0.014 + state.current.idleTime * 0.012;
  });
  return (
    <>
      <group ref={rings}>
        {[2.55, 2.9, 3.25].map((radius, i) => (
          <group key={radius}>
            <mesh>
              <torusGeometry
                args={[
                  radius,
                  i === 0 ? 0.055 : 0.025,
                  compact ? 8 : 12,
                  compact ? 72 : 120,
                ]}
              />
              <meshStandardMaterial
                color={i === 1 ? "#607f97" : gold}
                metalness={0.9}
                roughness={0.24}
                emissive={i === 1 ? "#28455e" : "#594522"}
                emissiveIntensity={0.17}
              />
            </mesh>
            {i === 0 && (
              <mesh position={[radius, 0, 0]}>
                <sphereGeometry args={[0.14, 20, 20]} />
                <meshStandardMaterial
                  color="#f5d59c"
                  metalness={0.8}
                  roughness={0.12}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>
      <group ref={documents}>
        {Array.from({ length: 5 }, (_, i) => (
          <group key={i}>
            <RoundedBox
              args={[0.95, 1.35, 0.045]}
              radius={0.035}
              smoothness={2}
            >
              <meshPhysicalMaterial
                color={i % 2 ? "#bac8d5" : "#1d3c55"}
                metalness={0.45}
                roughness={0.3}
                clearcoat={0.6}
              />
            </RoundedBox>
            {[0, 1, 2, 3].map((line) => (
              <mesh key={line} position={[-0.08, 0.35 - line * 0.16, 0.027]}>
                <boxGeometry
                  args={[
                    line === 0 ? 0.58 : 0.38 + line * 0.04,
                    line === 0 ? 0.035 : 0.012,
                    0.012,
                  ]}
                />
                <meshBasicMaterial color={line === 0 ? "#dbbb7c" : "#7d9cb3"} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#c8af85"
          size={0.022}
          transparent
          opacity={0.48}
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
      { t: 0, p: [0.4, 1.2, 12.5], look: [-2.25, 0.15, 0] },
      { t: 2.8, p: [5.9, 1.6, 5.4], look: [0, 0.05, 0] },
      { t: 6.1, p: [-3.8, 1.2, 8.4], look: [0, 0.1, 0] },
      { t: 9.3, p: [0.4, 0.45, 10.4], look: [0, 0.1, 0] },
      { t: 11.2, p: [0.1, 0.3, 11.2], look: [0, 0.05, 0] },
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
    const a = keyframes[i];
    const b = keyframes[i + 1];
    const amount = smooth(a.t, b.t, t);
    position
      .set(...(a.p as [number, number, number]))
      .lerp(new Vector3(...(b.p as [number, number, number])), amount);
    // Portrait framing keeps the full orbital silhouette inside the viewport.
    if (size.width < size.height)
      position.multiplyScalar(1.35 + smooth(2, 5, t) * 0.35);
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
      camera={{ position: [0.4, 1.2, 12.5], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#07121e"]} />
      <fog attach="fog" args={["#07121e", 14, 35]} />
      <ambientLight intensity={0.45} />
      <spotLight
        position={[5, 7, 5]}
        color="#ffe2ac"
        intensity={100}
        angle={0.7}
        penumbra={1}
        distance={25}
      />
      <pointLight
        position={[-5, 1, -3]}
        color="#759fce"
        intensity={35}
        distance={20}
      />
      <directionalLight position={[0, 3, 8]} intensity={2.5} color="#ffe7bc" />
      <Environment resolution={compact ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={5}
          position={[0, 5, -3]}
          scale={[10, 2, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#bad7ff"
          position={[-5, 0, 1]}
          scale={[2, 8, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={5}
          color="#ffe1b1"
          position={[4, 2, 3]}
          scale={[2, 6, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>
      <group position={[0, compact ? 0.9 : 0.1, 0]}>
        <BrandMark state={props.state} />
        <OrbitalAssembly state={props.state} compact={compact} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#07121e" metalness={0.6} roughness={0.3} />
      </mesh>
      <AmbientMotion state={props.state} paused={props.paused} />
      <CameraRig {...props} />
    </Canvas>
  );
}

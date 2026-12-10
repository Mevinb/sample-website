"use client";

import { AmbientMotion } from "./ambient-motion";
import { CompassSculpture, brandPalette } from "./compass-sculpture";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrthographicCamera,
} from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Group, MathUtils, Vector3 } from "three";

export type SceneState = {
  phase: number;
  pointerX: number;
  pointerY: number;
  orbit: number;
  idleTime: number;
};
type Props = {
  state: RefObject<SceneState>;
  onFailure: () => void;
  onReady: () => void;
  paused: boolean;
};

function Sculpture({ state, paused }: Pick<Props, "state" | "paused">) {
  const root = useRef<Group>(null);
  const orbital = useRef<Group>(null);
  const { invalidate, camera, size } = useThree();
  const target = useMemo(() => new Vector3(), []);
  const look = useMemo(() => new Vector3(0, 0.05, 0), []);
  useEffect(() => {
    camera.zoom = Math.min(size.width / 7.5, size.height / 7.2);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  useFrame(() => {
    if (!root.current || !orbital.current) return;
    const { phase, pointerX, pointerY, orbit, idleTime } = state.current;
    const rotation =
      -0.18 + pointerX * 0.08 + orbit + Math.sin(idleTime * 0.27) * 0.065;
    root.current.rotation.y = MathUtils.lerp(
      root.current.rotation.y,
      rotation,
      0.1,
    );
    root.current.rotation.x = MathUtils.lerp(
      root.current.rotation.x,
      -0.12 + pointerY * 0.035,
      0.1,
    );
    root.current.position.y = Math.sin(idleTime * 0.7) * 0.07;
    const angle = 0.1 + phase * 0.025;
    target.set(
      Math.sin(angle) * 10.6,
      1.4 + (3 - phase) * 0.28,
      Math.cos(angle) * 10.6,
    );
    camera.position.lerp(target, 0.08);
    camera.lookAt(look);
    orbital.current.rotation.y = idleTime * 0.025 + phase * 0.08;
    if (
      paused &&
      (Math.abs(root.current.rotation.y - rotation) > 0.001 ||
        camera.position.distanceTo(target) > 0.001)
    )
      invalidate();
  });
  return (
    <>
      <group ref={root}>
        <CompassSculpture state={state} compact={size.width < 768} />
      </group>
      <group ref={orbital}>
        <mesh rotation={[0.7, 0.35, 0.2]}>
          <torusGeometry args={[2.85, 0.012, 8, 96]} />
          <meshStandardMaterial
            color={brandPalette.sea}
            metalness={0.65}
            roughness={0.35}
            transparent
            opacity={0.7}
          />
        </mesh>
        <mesh rotation={[-0.3, 0.75, -0.2]}>
          <torusGeometry args={[3.05, 0.007, 6, 96]} />
          <meshStandardMaterial
            color="#b6cbd0"
            metalness={0.5}
            roughness={0.4}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.85, 0]}
        receiveShadow
      >
        <circleGeometry args={[3.5, 64]} />
        <meshStandardMaterial color="#e9f2f3" roughness={0.7} metalness={0.1} />
      </mesh>
    </>
  );
}
function FrameDriver({ state, onReady, onFailure, paused }: Props) {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", lost);
    onReady();
    const render = () => invalidate();
    window.addEventListener("prime-axis:render", render);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", lost);
      window.removeEventListener("prime-axis:render", render);
    };
  }, [gl, invalidate, onReady, onFailure]);
  return <Sculpture state={state} paused={paused} />;
}
export default function EnterpriseScene(props: Props) {
  const compact = window.matchMedia("(max-width: 767px)").matches;
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={[1, compact ? 1.2 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => gl.setClearColor("#f4f8f9", 0)}
    >
      <OrthographicCamera
        makeDefault
        position={[0.8, 1.5, 10.5]}
        zoom={70}
        near={0.1}
        far={60}
        onUpdate={(camera) => camera.lookAt(new Vector3(0, 0.05, 0))}
      />
      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#ffffff", "#aac6cd", 2]} />
      <directionalLight
        position={[-3, 6, 7]}
        intensity={3}
        castShadow
        shadow-mapSize={compact ? [512, 512] : [1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.001}
      />
      <directionalLight position={[5, 2, -3]} intensity={2} color="#b6e7eb" />
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          position={[-4, 4, 6]}
          scale={[4, 8, 1]}
          rotation={[0, Math.PI / 4, 0]}
        />
      </Environment>
      <AmbientMotion state={props.state} paused={props.paused} />
      <FrameDriver {...props} />
    </Canvas>
  );
}

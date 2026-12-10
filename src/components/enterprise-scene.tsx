"use client";

import { AmbientMotion } from "./ambient-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, OrthographicCamera } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Group, MathUtils, Vector3, type Mesh } from "three";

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
const navy = "#213e54";
const gold = "#bb965c";

function Block({
  position,
  size,
  color = "#f6f7f6",
  metalness = 0,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  metalness?: number;
}) {
  return (
    <RoundedBox
      args={size}
      position={position}
      radius={0.035}
      smoothness={2}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.32}
        metalness={metalness}
      />
    </RoundedBox>
  );
}

function Sculpture({ state, paused }: Pick<Props, "state" | "paused">) {
  const root = useRef<Group>(null);
  const columns = useRef<Group>(null);
  const pages = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const satellite = useRef<Group>(null);
  const { invalidate, camera, size } = useThree();
  const previous = useRef({ phase: -10, x: 0, y: 0 });
  const cameraTarget = useMemo(() => new Vector3(), []);
  const lookTarget = useMemo(() => new Vector3(0, 0.75, 0), []);
  useEffect(() => {
    const aspect = size.width / size.height;
    if ("zoom" in camera) {
      camera.zoom =
        Math.min(size.width / 8.8, size.height / 7.2) *
        (aspect < 0.9 ? 1.02 : 1);
      camera.updateProjectionMatrix();
    }
    invalidate();
  }, [camera, size, invalidate]);
  useFrame(() => {
    if (
      !root.current ||
      !columns.current ||
      !pages.current ||
      !ring.current ||
      !satellite.current
    )
      return;
    const { phase, pointerX, pointerY, orbit } = state.current;
    const targetRotation =
      -0.16 +
      pointerX * 0.09 +
      orbit +
      Math.sin(state.current.idleTime * 0.32) * 0.07;
    root.current.position.y =
      -0.5 + Math.sin(state.current.idleTime * 0.75) * 0.055;
    const angle = 0.55 + phase * 0.075;
    cameraTarget.set(
      Math.sin(angle) * 10.6,
      5.3 + (3 - phase) * 0.55,
      Math.cos(angle) * 10.6,
    );
    camera.position.lerp(cameraTarget, 0.06);
    camera.lookAt(lookTarget);
    root.current.rotation.y = MathUtils.lerp(
      root.current.rotation.y,
      targetRotation,
      0.08,
    );
    root.current.rotation.x = MathUtils.lerp(
      root.current.rotation.x,
      pointerY * 0.025,
      0.08,
    );
    const rise = MathUtils.clamp((phase + 0.2) / 3.2, 0.05, 1);
    columns.current.children.forEach((child, i) => {
      child.scale.y = MathUtils.clamp(rise * (1.35 - i * 0.08), 0.035, 1);
    });
    pages.current.children.forEach((child, i) => {
      child.position.y =
        0.25 + i * 0.105 + (1 - MathUtils.clamp(phase, 0, 1)) * i * 0.35;
    });
    ring.current.scale.setScalar(MathUtils.clamp((phase - 0.6) / 1.4, 0.01, 1));
    ring.current.rotation.z =
      0.22 + phase * 0.12 + Math.sin(state.current.idleTime * 0.4) * 0.09;
    satellite.current.scale.setScalar(
      MathUtils.clamp((phase - 1.5) / 1.5, 0.01, 1),
    );
    if (
      paused &&
      (Math.abs(previous.current.phase - phase) > 0.0001 ||
        Math.abs(root.current.rotation.y - targetRotation) > 0.0001 ||
        camera.position.distanceTo(cameraTarget) > 0.001 ||
        Math.abs(root.current.rotation.x - pointerY * 0.025) > 0.0001)
    )
      invalidate();
    previous.current = { phase, x: pointerX, y: pointerY };
  });
  return (
    <group ref={root} position={[0, -0.5, 0]}>
      <Block position={[0, -0.18, 0]} size={[5.6, 0.2, 4.5]} color="#e4e8e9" />
      <Block
        position={[0, -0.04, 0]}
        size={[5.48, 0.08, 4.38]}
        color="#fdfdfb"
      />
      <gridHelper
        args={[5.3, 16, "#d0d7da", "#e4e7e7"]}
        position={[0, 0.01, 0]}
        scale={[1, 1, 0.78]}
      />
      <group ref={pages} position={[-0.48, 0, 0.18]} rotation={[0, -0.08, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <Block
              position={[0, 0, 0]}
              size={[3.8, 0.075, 2.8]}
              color={i === 0 ? "#b99b6c" : "#fafbf9"}
            />
            {i === 3 && (
              <>
                <Block
                  position={[-0.95, 0.05, 0.95]}
                  size={[1.25, 0.012, 0.035]}
                  color={gold}
                />
                <Block
                  position={[-1.25, 0.05, 1.1]}
                  size={[0.65, 0.012, 0.025]}
                  color="#9daab2"
                />
              </>
            )}
          </group>
        ))}
      </group>
      <group ref={columns} position={[-0.6, 0.62, 0]}>
        {[0.65, 1.2, 1.85, 2.65].map((height, i) => (
          <group key={i} position={[-1.05 + i * 0.72, 0, -0.28]}>
            <Block
              position={[0, height / 2, 0]}
              size={[0.57, height, 0.85]}
              color={i === 3 ? gold : navy}
              metalness={i === 3 ? 0.68 : 0.35}
            />
            <Block
              position={[0, height + 0.015, 0]}
              size={[0.52, 0.025, 0.8]}
              color={i === 3 ? "#d7b57d" : "#4f6a7b"}
              metalness={0.4}
            />
          </group>
        ))}
      </group>
      <mesh position={[0.1, 1.8, -0.2]} rotation={[1.1, -0.3, 0.25]}>
        <torusGeometry args={[2.3, 0.018, 10, 96]} />
        <meshStandardMaterial
          color="#647f91"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>
      <mesh
        ref={ring}
        position={[0.1, 1.8, -0.2]}
        rotation={[0.25, 0.28, 0.4]}
        castShadow
      >
        <torusGeometry args={[2.05, 0.035, 12, 96]} />
        <meshStandardMaterial
          color="#c7a56b"
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>
      <group ref={satellite}>
        <group position={[1.85, 0.1, 1.25]} rotation={[0, 0.2, 0]}>
          <Block
            position={[0, 0.12, 0]}
            size={[1.08, 0.14, 0.8]}
            color={navy}
          />
          {[0, 1, 2].map((i) => (
            <Block
              key={i}
              position={[0, 0.24 + i * 0.055, 0]}
              size={[1, 0.035, 0.74]}
              color="#f9faf9"
            />
          ))}
          <Block
            position={[-0.2, 0.4, 0]}
            size={[0.42, 0.03, 0.035]}
            color={gold}
          />
        </group>
        <mesh position={[-2.1, 0.32, -1.5]} castShadow>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial
            color={gold}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>
        <mesh position={[2.15, 0.12, -1.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.045, 12, 40]} />
          <meshStandardMaterial color={navy} metalness={0.4} roughness={0.3} />
        </mesh>
      </group>
    </group>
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
    // The scroll controller requests frames only while a tween or pointer move is active.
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
      onCreated={({ gl }) => {
        gl.setClearColor("#f7f8fa", 0);
      }}
    >
      <OrthographicCamera
        makeDefault
        position={[7.2, 5.3, 7.8]}
        zoom={70}
        near={0.1}
        far={60}
        onUpdate={(camera) => camera.lookAt(new Vector3(0, 0.75, 0))}
      />
      <ambientLight intensity={1.8} />
      <hemisphereLight args={["#ffffff", "#b3bcc8", 2]} />
      <directionalLight
        position={[-4, 8, 5]}
        intensity={3.2}
        castShadow
        shadow-mapSize={compact ? [512, 512] : [1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.001}
      />
      <directionalLight position={[5, 3, -3]} intensity={1.7} color="#e5edff" />
      <AmbientMotion state={props.state} paused={props.paused} />
      <FrameDriver {...props} />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.81, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <shadowMaterial transparent opacity={0.12} />
      </mesh>
    </Canvas>
  );
}

"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import { Group, MathUtils, Shape } from "three";

export const brandPalette = {
  deep: "#0c3b45",
  teal: "#145461",
  sea: "#327b86",
  light: "#66a4ad",
  silver: "#bac9cf",
  white: "#eef5f5",
};

type MotionSource = { idleTime: number; time?: number; phase?: number };
function polygon(points: number[][]) {
  const shape = new Shape();
  points.forEach(([x, y], index) =>
    index ? shape.lineTo(x, y) : shape.moveTo(x, y),
  );
  shape.closePath();
  return shape;
}

/** Faceted compass rose and rising arrow derived from the supplied Prime Axis mark. */
export function CompassSculpture({
  state,
  cinematic = false,
  compact = false,
  studio = false,
}: {
  state: RefObject<MotionSource>;
  cinematic?: boolean;
  compact?: boolean;
  studio?: boolean;
}) {
  const rose = useRef<Group>(null);
  const ring = useRef<Group>(null);
  const arrow = useRef<Group>(null);
  const shapes = useMemo(() => {
    const cardinal = {
      left: polygon([
        [0, 0],
        [-0.35, 0.34],
        [0, 2.16],
      ]),
      right: polygon([
        [0, 0],
        [0, 2.16],
        [0.35, 0.34],
      ]),
    };
    const diagonal = {
      left: polygon([
        [0, 0],
        [-0.22, 0.25],
        [0, 1.72],
      ]),
      right: polygon([
        [0, 0],
        [0, 1.72],
        [0.22, 0.25],
      ]),
    };
    const arrowLeft = polygon([
      [-0.13, -0.45],
      [-0.13, 2.1],
      [-0.42, 2.1],
      [0, 2.8],
      [0, -0.45],
    ]);
    const arrowRight = polygon([
      [0, -0.45],
      [0, 2.8],
      [0.42, 2.1],
      [0.13, 2.1],
      [0.13, -0.45],
    ]);
    return { cardinal, diagonal, arrowLeft, arrowRight };
  }, []);
  const bevel = useMemo(
    () => ({
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.016,
      bevelThickness: 0.018,
      steps: 1,
    }),
    [],
  );
  useFrame(() => {
    const idle = state.current.idleTime;
    const t = state.current.time || 0;
    const phase = state.current.phase ?? 3;
    const separation = cinematic
      ? (MathUtils.smoothstep(t, 1.5, 3.5) -
          MathUtils.smoothstep(t, 3.5, 7.1)) *
        0.58
      : (3 - phase) * 0.075;
    if (rose.current)
      rose.current.children.forEach((arm, index) => {
        const angle = (index * Math.PI) / 4;
        arm.position.set(
          -Math.sin(angle) * separation,
          Math.cos(angle) * separation,
          // Adjacent facets overlap near the hub. Distinct, shallow depth
          // tiers keep their caps from sharing a plane without altering XY.
          (index % 2 === 0 ? 0.035 : 0) +
            index * 0.0015 +
            (index % 2) * separation * 0.3,
        );
      });
    if (ring.current) ring.current.rotation.z = Math.sin(idle * 0.22) * 0.045;
    if (arrow.current) {
      arrow.current.position.z = 0.18 + separation * 0.35;
      arrow.current.position.y = Math.sin(idle * 0.6) * 0.025;
      arrow.current.rotation.z = -Math.PI / 4 + Math.sin(idle * 0.28) * 0.025;
    }
  });
  return (
    <>
      <group ref={ring} position={[0, 0, -0.16]}>
        {[0, 1, 2, 3].map((index) => (
          <group key={index} rotation={[0, 0, (index * Math.PI) / 2 + 0.12]}>
            <mesh position={[0, 0, 0]}>
              <torusGeometry
                args={[1.66, 0.07, 8, compact ? 24 : 40, Math.PI / 2 - 0.24]}
              />
              <meshPhysicalMaterial
                color={brandPalette.sea}
                metalness={0.65}
                roughness={0.26}
                clearcoat={0.7}
              />
            </mesh>
            <mesh position={[0, 0, -0.055]}>
              <torusGeometry
                args={[1.55, 0.045, 8, compact ? 24 : 40, Math.PI / 2 - 0.24]}
              />
              <meshPhysicalMaterial
                color={brandPalette.silver}
                metalness={0.72}
                roughness={0.22}
              />
            </mesh>
          </group>
        ))}
        {!studio &&
          Array.from({ length: 48 }, (_, index) => {
            const angle = (index / 48) * Math.PI * 2;
            return (
              <mesh
                key={index}
                position={[Math.sin(angle) * 2.42, Math.cos(angle) * 2.42, 0]}
                rotation={[0, 0, -angle]}
              >
                <boxGeometry
                  args={[
                    index % 4 === 0 ? 0.025 : 0.012,
                    index % 4 === 0 ? 0.13 : 0.065,
                    0.018,
                  ]}
                />
                <meshStandardMaterial
                  color={
                    index % 4 === 0 ? brandPalette.sea : brandPalette.silver
                  }
                  metalness={0.4}
                  roughness={0.4}
                />
              </mesh>
            );
          })}
      </group>
      <group ref={rose}>
        {Array.from({ length: 8 }, (_, index) => {
          const pair = index % 2 === 0 ? shapes.cardinal : shapes.diagonal;
          return (
            <group key={index}>
              <group rotation={[0, 0, (index * Math.PI) / 4]}>
                <mesh castShadow>
                  <extrudeGeometry args={[pair.left, bevel]} />
                  <meshPhysicalMaterial
                    color={index % 2 ? brandPalette.sea : brandPalette.teal}
                    metalness={0.65}
                    roughness={0.25}
                    clearcoat={0.8}
                  />
                </mesh>
                <mesh castShadow>
                  <extrudeGeometry args={[pair.right, bevel]} />
                  <meshPhysicalMaterial
                    color={index % 2 ? brandPalette.light : brandPalette.silver}
                    metalness={0.58}
                    roughness={0.24}
                    clearcoat={0.6}
                  />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>
      <group
        ref={arrow}
        rotation={[0, 0, -Math.PI / 4]}
        position={[0, 0, 0.18]}
      >
        <mesh castShadow>
          <extrudeGeometry
            args={[shapes.arrowLeft, { ...bevel, depth: 0.13 }]}
          />
          <meshPhysicalMaterial
            color={brandPalette.sea}
            metalness={0.68}
            roughness={0.2}
            clearcoat={0.8}
          />
        </mesh>
        <mesh castShadow>
          <extrudeGeometry
            args={[shapes.arrowRight, { ...bevel, depth: 0.13 }]}
          />
          <meshPhysicalMaterial
            color={brandPalette.deep}
            metalness={0.62}
            roughness={0.22}
            clearcoat={0.8}
          />
        </mesh>
      </group>
    </>
  );
}

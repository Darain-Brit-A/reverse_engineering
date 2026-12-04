import { useLayoutEffect, useRef } from 'react';
import { Object3D } from 'three';
import Box from './Box';
import Fan from './Fan';
import Tube from './Tube';

const COPPER = '#b87333';
const ALUMINIUM = '#c9ccd1';
const FIN_COUNT = 28;
const FIN_BOTTOM = 0.7;
const FIN_TOP = 2.85;
const HEATPIPES = [-0.3, -0.1, 0.1, 0.3];

// Liquid coolers: the radiator is mounted on the top panel of the case, behind the board's top edge.
const RADIATOR = { x: 1.6, y: 1.75, z: -2.45, fanSize: 2.2, fanPitch: 2.4 };

// A stack of thin aluminium fins, drawn as one instanced mesh (one draw call).
function FinStack({ width, depth, x = 0 }) {
  const finsRef = useRef(null);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    const step = (FIN_TOP - FIN_BOTTOM) / (FIN_COUNT - 1);
    for (let index = 0; index < FIN_COUNT; index += 1) {
      dummy.position.set(x, FIN_BOTTOM + index * step, 0);
      dummy.updateMatrix();
      finsRef.current.setMatrixAt(index, dummy.matrix);
    }
    finsRef.current.instanceMatrix.needsUpdate = true;
  }, [x]);

  return (
    <instancedMesh ref={finsRef} args={[undefined, undefined, FIN_COUNT]}>
      <boxGeometry args={[width, 0.03, depth]} />
      <meshStandardMaterial color={ALUMINIUM} metalness={0.8} roughness={0.35} />
    </instancedMesh>
  );
}

function BasePlate() {
  return <Box size={[1, 0.12, 1]} position={[0, 0.06, 0]} color={COPPER} metalness={0.8} roughness={0.3} />;
}

function Heatpipes({ height }) {
  return HEATPIPES.map((x) => (
    <mesh key={x} position={[x, 0.1 + height / 2, 0]}>
      <cylinderGeometry args={[0.05, 0.05, height, 10]} />
      <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
    </mesh>
  ));
}

// Single tower: copper base and heatpipes, a tall fin stack with a cap, and a 120 mm fan on the side.
function Tower({ cap }) {
  return (
    <group>
      <BasePlate />
      <Heatpipes height={2.85} />
      <FinStack width={0.9} depth={2.3} />
      <Box size={[0.94, 0.06, 2.34]} position={[0, FIN_TOP + 0.07, 0]} color={cap} metalness={0.5} roughness={0.4} />
      <Fan size={2.2} position={[0.6, 1.75, 0]} rotation={[0, 0, -Math.PI / 2]} />
    </group>
  );
}

// Dual tower: two fin stacks with a fan between them and one in front.
function DualTower({ cap }) {
  return (
    <group>
      <BasePlate />
      <Heatpipes height={2.85} />
      {[-0.55, 0.6].map((x) => (
        <group key={x}>
          <FinStack width={0.72} depth={2.3} x={x} />
          <Box size={[0.76, 0.06, 2.34]} position={[x, FIN_TOP + 0.07, 0]} color={cap} metalness={0.5} roughness={0.4} />
        </group>
      ))}
      <Fan size={2.2} position={[0.03, 1.75, 0]} rotation={[0, 0, -Math.PI / 2]} />
      <Fan size={2.2} position={[1.08, 1.75, 0]} rotation={[0, 0, -Math.PI / 2]} />
    </group>
  );
}

// Low profile: a short, wide fin block with the fan lying on top.
function LowProfile({ cap }) {
  return (
    <group>
      <BasePlate />
      {[0.16, 0.24, 0.32, 0.4, 0.48].map((y) => (
        <Box key={y} size={[1.8, 0.03, 1.8]} position={[0, y, 0]} color={ALUMINIUM} metalness={0.8} roughness={0.35} />
      ))}
      <Fan size={1.8} position={[0, 0.62, 0]} frame={cap} />
    </group>
  );
}

// Liquid AIO: a round pump block on the CPU, two hoses, and a radiator with 2 or 3 fans on the case's top panel.
function Liquid({ fans, cap, glow }) {
  const length = fans * RADIATOR.fanPitch;
  const start = RADIATOR.x - length / 2;
  const hoseEnd = start + 0.11;

  return (
    <group>
      {/* Pump block with a lit ring */}
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.42, 32]} />
        <meshStandardMaterial color="#1e1e22" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 32]} />
        <meshStandardMaterial color={cap} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.47, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.035, 8, 40]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.9} />
      </mesh>

      {/* Hoses */}
      <Tube from={[-0.15, 0.35, -0.45]} to={[hoseEnd, RADIATOR.y + 0.4, RADIATOR.z + 0.2]} />
      <Tube from={[0.15, 0.35, -0.45]} to={[hoseEnd, RADIATOR.y - 0.4, RADIATOR.z + 0.2]} />

      {/* Radiator: the core, an end tank at each side, and the fans facing into the case */}
      <Box size={[length, 2.3, 0.28]} position={[RADIATOR.x, RADIATOR.y, RADIATOR.z]} color="#2a2a2e" metalness={0.4} roughness={0.6} />
      {[start + 0.11, start + length - 0.11].map((x) => (
        <Box key={x} size={[0.22, 2.4, 0.38]} position={[x, RADIATOR.y, RADIATOR.z]} color="#1e1e22" />
      ))}
      {Array.from({ length: fans }, (_, index) => (
        <Fan
          key={index}
          size={RADIATOR.fanSize}
          position={[start + RADIATOR.fanPitch * (index + 0.5), RADIATOR.y, RADIATOR.z + 0.26]}
          rotation={[Math.PI / 2, 0, 0]}
          glow={glow}
        />
      ))}
    </group>
  );
}

const COOLER_TYPES = { tower: Tower, dual: DualTower, lowprofile: LowProfile, aio: Liquid };

// The CPU cooler, sitting on the processor's lid. The `look.type` picks the kind of cooler.
export default function CoolerModel({ product }) {
  const { type, ...look } = product.look;
  const Cooler = COOLER_TYPES[type];
  return <Cooler {...look} />;
}

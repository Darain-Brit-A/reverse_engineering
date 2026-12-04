import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { MathUtils } from 'three';
import { MODEL_FIT, PRODUCT_MODELS } from './productModels';

const SMOOTHING = 6;

// Shared looks for the inner parts; 'body' uses the colour picked on the page.
// Low metalness on purpose: there's no environment map to reflect, so metallic parts would render black.
const MATERIALS = {
  screen: { color: '#1b1e2b', roughness: 0.2, metalness: 0.1 },
  dark: { color: '#45454c', roughness: 0.55, metalness: 0.1 },
  metal: { color: '#c4c4ca', roughness: 0.3, metalness: 0.2 },
  board: { color: '#2f8a5a', roughness: 0.6, metalness: 0.1 },
  battery: { color: '#6a6a73', roughness: 0.45, metalness: 0.15 },
  soft: { color: '#3a3a40', roughness: 0.9, metalness: 0 },
  glass: { color: '#dde1ea', roughness: 0.15, metalness: 0.1 },
};
const BODY_LOOK = { roughness: 0.4, metalness: 0.1 };

const GEOMETRY = {
  box: (args) => <boxGeometry args={args} />,
  cylinder: (args) => <cylinderGeometry args={args} />,
  torus: (args) => <torusGeometry args={args} />,
  sphere: (args) => <sphereGeometry args={args} />,
  capsule: (args) => <capsuleGeometry args={args} />,
};

// One part: eases between its closed position and its "opened up" position.
function Part({ part, amount, bodyColor }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    for (let axis = 0; axis < 3; axis += 1) {
      const key = 'xyz'[axis];
      const target = part.position[axis] + part.explode[axis] * amount;
      ref.current.position[key] = MathUtils.damp(ref.current.position[key], target, SMOOTHING, delta);
    }
  });

  const look = part.material === 'body' ? { ...BODY_LOOK, color: bodyColor } : MATERIALS[part.material];
  return (
    <mesh ref={ref} position={part.position} rotation={part.rotation ?? [0, 0, 0]}>
      {GEOMETRY[part.shape](part.args)}
      <meshStandardMaterial {...look} />
    </mesh>
  );
}

// Turns the model slowly by itself; dragging (OrbitControls) turns the camera around it.
function Spinner({ children }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.25;
  });
  return <group ref={ref}>{children}</group>;
}

/**
 * The product page's 3D view: a simple model of the product in the chosen colour.
 * Drag to turn it; `exploded` spreads its parts apart to show what's inside.
 */
export default function ProductViewer3D({ model, color, exploded }) {
  const parts = PRODUCT_MODELS[model] ?? PRODUCT_MODELS.phone;
  const fit = MODEL_FIT[model] ?? {};
  const amount = exploded ? 1 : 0;

  return (
    <Canvas camera={{ position: [3, 1.8, 4], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#ffffff', '#b0b0b8', 1.2]} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} />
      <group scale={fit.scale ?? 1} position={[0, fit.y ?? 0, 0]}>
        <Spinner>
          {/* The part lists never change order, so the index is a stable key. */}
          {parts.map((part, i) => (
            <Part key={i} part={part} amount={amount} bodyColor={color} />
          ))}
        </Spinner>
      </group>
      <ContactShadows position={[0, -1.1, 0]} opacity={0.3} scale={8} blur={2.4} far={3} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}

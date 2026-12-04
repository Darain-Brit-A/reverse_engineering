import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const BLADES = [0, 1, 2, 3, 4, 5, 6];
const SPIN_SPEED = 5;

/**
 * A round fan facing up (+y): a ring, a hub and seven spinning blades. Rotate the group to face it
 * another way. `glow` lights the ring up for RGB fans.
 */
export default function Fan({ size = 1, frame = '#1c1c20', blade = '#2e2e34', glow, ...props }) {
  const rotorRef = useRef(null);
  const radius = size / 2;

  useFrame((_, delta) => {
    rotorRef.current.rotation.y += delta * SPIN_SPEED;
  });

  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.9, radius * 0.08, 8, 32]} />
        <meshStandardMaterial
          color={glow ?? frame}
          emissive={glow ?? '#000000'}
          emissiveIntensity={glow ? 0.9 : 0}
          roughness={0.5}
        />
      </mesh>
      <group ref={rotorRef}>
        <mesh>
          <cylinderGeometry args={[radius * 0.28, radius * 0.28, radius * 0.18, 20]} />
          <meshStandardMaterial color={frame} roughness={0.5} />
        </mesh>
        {BLADES.map((index) => (
          <group key={index} rotation={[0, (index / BLADES.length) * Math.PI * 2, 0]}>
            <mesh position={[radius * 0.56, 0, 0]} rotation={[0.45, 0, 0]}>
              <boxGeometry args={[radius * 0.58, radius * 0.03, radius * 0.32]} />
              <meshStandardMaterial color={blade} roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

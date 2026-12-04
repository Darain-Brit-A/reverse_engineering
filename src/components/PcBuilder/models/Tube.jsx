import { useMemo } from 'react';
import { Quaternion, Vector3 } from 'three';

const UP = new Vector3(0, 1, 0);

// A straight round tube from one point to another (liquid cooler hoses).
export default function Tube({ from, to, radius = 0.08, color = '#1a1a1e' }) {
  const { middle, length, turn } = useMemo(() => {
    const start = new Vector3(...from);
    const end = new Vector3(...to);
    const direction = end.clone().sub(start);
    return {
      middle: start.clone().add(end).multiplyScalar(0.5),
      length: direction.length(),
      turn: new Quaternion().setFromUnitVectors(UP, direction.normalize()),
    };
  }, [from, to]);

  return (
    <mesh position={middle} quaternion={turn}>
      <cylinderGeometry args={[radius, radius, length, 12]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

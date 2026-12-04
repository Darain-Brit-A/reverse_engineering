import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';

const SMOOTHING = 8;

/**
 * Places one part in the build. It grows in when it first appears, and moves
 * between its assembled position and its exploded position as `explode` goes 0 → 1.
 */
export default function BuildPart({ position, explode, amount, children }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    const group = ref.current;
    for (let axis = 0; axis < 3; axis += 1) {
      const target = position[axis] + explode[axis] * amount;
      const key = 'xyz'[axis];
      group.position[key] = MathUtils.damp(group.position[key], target, SMOOTHING, delta);
    }
    const scale = MathUtils.damp(group.scale.x, 1, SMOOTHING, delta);
    group.scale.setScalar(scale);
  });

  return (
    <group ref={ref} position={position} scale={0.001}>
      {children}
    </group>
  );
}

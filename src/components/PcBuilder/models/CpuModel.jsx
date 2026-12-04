import { useLayoutEffect, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import { Object3D } from 'three';

const PIN_ROWS = 14;
const PIN_SPACING = 0.1;
const BRAND_COLORS = { VERTEX: '#5a70f0', COREX: '#2b2b30' };

// Stylised processor: green substrate, metal lid with a brand stripe, gold pins underneath.
export default function CpuModel({ product }) {
  const pinsRef = useRef(null);

  // Lay the pins out once as a single instanced mesh (196 pins, one draw call).
  useLayoutEffect(() => {
    const dummy = new Object3D();
    const offset = ((PIN_ROWS - 1) * PIN_SPACING) / 2;
    for (let row = 0; row < PIN_ROWS; row += 1) {
      for (let col = 0; col < PIN_ROWS; col += 1) {
        dummy.position.set(row * PIN_SPACING - offset, -0.06, col * PIN_SPACING - offset);
        dummy.updateMatrix();
        pinsRef.current.setMatrixAt(row * PIN_ROWS + col, dummy.matrix);
      }
    }
    pinsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const unlocked = product.specs.includes('Unlocked');

  return (
    <group>
      {/* Substrate */}
      <mesh>
        <boxGeometry args={[1.6, 0.06, 1.6]} />
        <meshStandardMaterial color="#1f5f3a" roughness={0.6} />
      </mesh>

      {/* Gold orientation marker in one corner */}
      <mesh position={[-0.7, 0.035, 0.7]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
        <circleGeometry args={[0.06, 3]} />
        <meshStandardMaterial color="#d4a73c" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Metal lid */}
      <RoundedBox args={[1.2, 0.1, 1.2]} radius={0.03} smoothness={4} position={[0, 0.08, 0]}>
        <meshStandardMaterial color="#c9ccd1" metalness={0.85} roughness={0.3} />
      </RoundedBox>

      {/* Brand stripe on the lid */}
      <mesh position={[0, 0.132, -0.3]}>
        <boxGeometry args={[0.7, 0.006, 0.12]} />
        <meshStandardMaterial color={BRAND_COLORS[product.brand] ?? '#5a70f0'} roughness={0.4} />
      </mesh>

      {/* Unlocked chips get a small gold badge */}
      {unlocked && (
        <mesh position={[0.38, 0.132, 0.38]}>
          <boxGeometry args={[0.18, 0.006, 0.18]} />
          <meshStandardMaterial color="#d4a73c" metalness={0.8} roughness={0.3} />
        </mesh>
      )}

      {/* Gold pins */}
      <instancedMesh ref={pinsRef} args={[undefined, undefined, PIN_ROWS * PIN_ROWS]}>
        <boxGeometry args={[0.03, 0.03, 0.03]} />
        <meshStandardMaterial color="#d4a73c" metalness={0.9} roughness={0.25} />
      </instancedMesh>
    </group>
  );
}

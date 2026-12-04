import { RoundedBox } from '@react-three/drei';
import Box from './Box';
import Fan from './Fan';

const BODY = [3.2, 3, 1.7];
const MODULAR_PORTS = [-0.9, -0.3, 0.3, 0.9];

/**
 * Power supply in the bottom chamber of the case: a rounded box in the unit's colour, the fan on the
 * side that faces the glass, a strip in the colour of its 80+ rating (bronze, gold, platinum,
 * titanium), and a row of cable sockets on the front if it is modular.
 */
export default function PsuModel({ product }) {
  const { body, rating, modular } = product.look;
  const [width, height, depth] = BODY;

  return (
    <group>
      <RoundedBox args={BODY} radius={0.06} smoothness={3}>
        <meshStandardMaterial color={body} metalness={0.4} roughness={0.5} />
      </RoundedBox>

      {/* Fan behind a grille ring, facing up through the glass */}
      <Fan size={2.4} position={[0, height / 2 + 0.02, 0]} frame="#2b2b30" />
      <mesh position={[0, height / 2 + 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.22, 0.04, 8, 40]} />
        <meshStandardMaterial color="#8a8f99" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* 80+ rating strip along the top edge */}
      <Box size={[width - 0.3, 0.03, 0.2]} position={[0, height / 2 + 0.01, depth / 2 - 0.15]} color={rating} metalness={0.7} roughness={0.3} />

      {/* Cable sockets on the front (towards the inside of the case) for modular units */}
      {modular &&
        MODULAR_PORTS.map((y) => (
          <Box key={y} size={[0.04, 0.4, 0.7]} position={[width / 2 + 0.01, y, 0]} color="#111114" />
        ))}
    </group>
  );
}

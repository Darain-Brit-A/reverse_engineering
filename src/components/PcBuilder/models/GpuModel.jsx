import { RoundedBox } from '@react-three/drei';
import Box from './Box';
import Fan from './Fan';

// The metal bracket at the back of the case is at x = -2.1; the card runs forward from there.
const BRACKET_X = -2.1;

/**
 * Graphics card standing in the PCIe slot: a green board with the gold edge connector, a metal
 * bracket, a dark backplate, a shroud in the card's colour with 2 or 3 spinning fans facing down
 * (+z), a lit accent strip along the top edge and the power connector. Length, height and thickness
 * come from the product, so bigger cards look bigger.
 */
export default function GpuModel({ product }) {
  const { length, height = 2.2, depth = 0.7, fans, shroud, accent } = product.look;
  const centreX = BRACKET_X + length / 2;
  const fanSize = Math.min(height * 0.82, (length / fans) * 0.92);
  const fanSpacing = length / fans;

  return (
    <group>
      {/* Board and the gold edge connector that goes into the slot */}
      <Box size={[length, height * 0.92, 0.06]} position={[centreX, height * 0.46, 0]} color="#1d3b2a" />
      <Box size={[1.6, 0.12, 0.05]} position={[-0.6, -0.02, 0]} color="#d4a73c" metalness={0.8} roughness={0.3} />

      {/* Bracket, backplate */}
      <Box size={[0.06, height, depth + 0.3]} position={[BRACKET_X, height / 2, depth / 2]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      <Box size={[length - 0.15, height * 0.94, 0.04]} position={[centreX, height * 0.47, -0.07]} color="#2b2b30" metalness={0.5} roughness={0.4} />

      {/* Shroud with the fans */}
      <RoundedBox
        args={[length - 0.1, height, depth]}
        radius={0.08}
        smoothness={3}
        position={[centreX + 0.05, height / 2, 0.04 + depth / 2]}
      >
        <meshStandardMaterial color={shroud} metalness={0.3} roughness={0.5} />
      </RoundedBox>
      {Array.from({ length: fans }, (_, index) => (
        <Fan
          key={index}
          size={fanSize}
          position={[BRACKET_X + fanSpacing * (index + 0.5), height / 2, 0.06 + depth]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      ))}

      {/* Lit accent strip on the top edge, and the power connector */}
      <Box size={[length * 0.55, 0.04, depth * 0.5]} position={[centreX, height + 0.01, 0.04 + depth / 2]} color={accent} glow={accent} />
      <Box size={[0.5, 0.14, 0.22]} position={[centreX + length * 0.25, height + 0.07, 0.15]} color="#1a1a1e" />
    </group>
  );
}

import Box from './Box';

// The kit is two sticks, in the second and fourth DIMM slots (dual channel).
const STICKS = [0, 0.5];

/**
 * A two-stick DDR5 kit standing in the DIMM slots: gold contacts, a green board, a heat spreader in
 * the kit's colour, and either a coloured stripe or a glowing RGB bar along the top.
 */
export default function MemoryModel({ product }) {
  const { spreader, stripe, glow } = product.look;

  return (
    <group>
      {STICKS.map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Box size={[0.06, 0.08, 2.4]} position={[0, 0.02, 0]} color="#d4a73c" metalness={0.8} roughness={0.3} />
          <Box size={[0.05, 0.6, 2.66]} position={[0, 0.32, 0]} color="#1f5f3a" />
          <Box size={[0.14, 0.56, 2.6]} position={[0, 0.4, 0]} color={spreader} metalness={0.6} roughness={0.35} />
          {glow ? (
            <Box size={[0.12, 0.16, 2.5]} position={[0, 0.76, 0]} color={glow} glow={glow} roughness={0.3} />
          ) : (
            <Box size={[0.146, 0.08, 1.6]} position={[0, 0.5, 0]} color={stripe} roughness={0.4} />
          )}
        </group>
      ))}
    </group>
  );
}

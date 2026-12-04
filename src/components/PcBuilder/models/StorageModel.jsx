import Box from './Box';

const LENGTH = 1.6;
const HEATSINK_RIDGES = [-0.15, -0.05, 0.05, 0.15];

/**
 * M.2 NVMe SSD lying flat on the board, connector end towards the back: a dark board with gold
 * contacts, a controller and two memory chips under a label in the brand's colour. Drives with a
 * heatsink get a ridged metal cover instead of the bare chips.
 */
export default function StorageModel({ product }) {
  const { label, heatsink } = product.look;

  return (
    <group>
      <Box size={[LENGTH, 0.03, 0.44]} position={[0, 0.015, 0]} color="#1e1e22" />
      <Box size={[0.1, 0.032, 0.36]} position={[-LENGTH / 2 + 0.05, 0.016, 0]} color="#d4a73c" metalness={0.8} roughness={0.3} />

      {heatsink ? (
        <group>
          <Box size={[LENGTH - 0.15, 0.12, 0.46]} position={[0.05, 0.09, 0]} color={heatsink} metalness={0.7} roughness={0.35} />
          {HEATSINK_RIDGES.map((z) => (
            <Box key={z} size={[LENGTH - 0.25, 0.06, 0.04]} position={[0.05, 0.18, z]} color={heatsink} metalness={0.7} roughness={0.35} />
          ))}
        </group>
      ) : (
        <group>
          <Box size={[0.3, 0.04, 0.3]} position={[-0.4, 0.05, 0]} color="#111114" />
          <Box size={[0.36, 0.04, 0.32]} position={[0.05, 0.05, 0]} color="#111114" />
          <Box size={[0.36, 0.04, 0.32]} position={[0.5, 0.05, 0]} color="#111114" />
          <Box size={[1.1, 0.006, 0.38]} position={[0.1, 0.074, 0]} color={label} roughness={0.5} />
        </group>
      )}
    </group>
  );
}

import Box from './Box';

const GOLD = '#d4a73c';
const SLOT_DARK = '#2a2a30';
const SLOT_LIGHT = '#8a8f99';

// Board outline [xMin, xMax, zMin, zMax] and slot layout for each form factor.
// The CPU socket is always at the origin, so the processor and cooler sit in the same place.
const FORM_FACTORS = {
  atx: { edges: [-2, 2.9, -1.6, 4.5], ramSlots: [1.6, 1.85, 2.1, 2.35], extraPcie: 3.6, chipset: [1.7, 3.6, 1.3] },
  matx: { edges: [-2, 2.9, -1.6, 3.3], ramSlots: [1.6, 1.85, 2.1, 2.35], extraPcie: 2.8, chipset: [1.9, 2.75, 1] },
  itx: { edges: [-2, 2.8, -1.5, 2.6], ramSlots: [1.85, 2.35], extraPcie: null, chipset: null },
};

/**
 * Stylised motherboard lying flat: a dark board, the CPU socket, VRM heatsinks and the rear I/O cover
 * in the brand's accent colour, DIMM slots, PCIe slots, an M.2 connector, a chipset heatsink and the
 * power connectors. The size and the number of slots follow the form factor.
 */
export default function MotherboardModel({ product }) {
  const { formFactor, pcb, accent } = product.look;
  const { edges, ramSlots, extraPcie, chipset } = FORM_FACTORS[formFactor];
  const [xMin, xMax, zMin, zMax] = edges;

  return (
    <group>
      {/* Board */}
      <Box size={[xMax - xMin, 0.08, zMax - zMin]} position={[(xMin + xMax) / 2, 0, (zMin + zMax) / 2]} color={pcb} />

      {/* CPU socket: a metal frame around a dark bed, with the retention lever on the right */}
      <Box size={[1.62, 0.02, 1.62]} position={[0, 0.05, 0]} color="#3a3a40" />
      <Box size={[1.9, 0.05, 0.14]} position={[0, 0.065, -0.88]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      <Box size={[1.9, 0.05, 0.14]} position={[0, 0.065, 0.88]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      <Box size={[0.14, 0.05, 1.62]} position={[-0.88, 0.065, 0]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      <Box size={[0.14, 0.05, 1.62]} position={[0.88, 0.065, 0]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      <Box size={[0.05, 0.05, 1.7]} position={[1.04, 0.07, 0]} color="#b8bcc4" metalness={0.8} roughness={0.3} />

      {/* VRM heatsinks to the left of and above the socket */}
      <Box size={[0.45, 0.42, 2.2]} position={[-1.2, 0.25, -0.05]} color={accent} metalness={0.5} roughness={0.4} />
      <Box size={[2, 0.42, 0.5]} position={[-0.1, 0.25, -1.25]} color={accent} metalness={0.5} roughness={0.4} />

      {/* Rear I/O cover along the back edge */}
      <Box size={[0.5, 0.62, 2]} position={[xMin + 0.25, 0.35, -0.4]} color="#2b2b30" metalness={0.4} roughness={0.5} />
      <Box size={[0.52, 0.06, 1.6]} position={[xMin + 0.25, 0.67, -0.4]} color={accent} glow={accent} />

      {/* DIMM slots, two colours alternating */}
      {ramSlots.map((x, index) => (
        <Box
          key={x}
          size={[0.12, 0.12, 2.8]}
          position={[x, 0.1, 0]}
          color={index % 2 === 0 ? SLOT_DARK : SLOT_LIGHT}
        />
      ))}

      {/* Main PCIe x16 slot with a metal shield, where the graphics card goes */}
      <Box size={[3.4, 0.12, 0.18]} position={[-0.2, 0.1, 2]} color="#b8bcc4" metalness={0.8} roughness={0.3} />
      {extraPcie !== null && (
        <Box size={[2.4, 0.1, 0.14]} position={[-0.7, 0.09, extraPcie]} color={SLOT_DARK} />
      )}

      {/* M.2 connector and the standoff at the other end of the SSD */}
      <Box size={[0.12, 0.08, 0.4]} position={[-1.35, 0.08, 1.15]} color={SLOT_DARK} />
      <mesh position={[0.32, 0.07, 1.15]}>
        <cylinderGeometry args={[0.05, 0.05, 0.06, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Chipset heatsink */}
      {chipset && (
        <Box
          size={[chipset[2], 0.18, chipset[2]]}
          position={[chipset[0], 0.13, chipset[1]]}
          color={accent}
          metalness={0.5}
          roughness={0.4}
        />
      )}

      {/* 24-pin and 8-pin power connectors */}
      <Box size={[0.24, 0.22, 0.9]} position={[xMax - 0.2, 0.15, 0.3]} color="#1a1a1e" />
      <Box size={[0.5, 0.2, 0.22]} position={[-1.4, 0.14, zMin + 0.2]} color="#1a1a1e" />
    </group>
  );
}

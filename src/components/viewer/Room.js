'use client';
import { useMemo } from 'react';
import * as THREE from 'three';

const WALL_HEIGHT = 2.8;
const WALL_THICKNESS = 0.1;
const SCALE = 0.02;

const ROOM_MATERIALS = {
  'living-room': { floor: '#c4a47a', wall: '#f2ebe0', baseboard: '#d4c5b0', accent: '#7c3aed' },
  'bedroom': { floor: '#b89870', wall: '#eee5da', baseboard: '#d0c0a8', accent: '#06b6d4' },
  'kitchen': { floor: '#9a9088', wall: '#f0e8dc', baseboard: '#c8b8a4', accent: '#f59e0b' },
  'bathroom': { floor: '#7a9a98', wall: '#e0eded', baseboard: '#b0c4c2', accent: '#10b981' },
  'dining-room': { floor: '#b89070', wall: '#f0e6da', baseboard: '#ccb8a0', accent: '#f43f5e' },
  'office': { floor: '#a89078', wall: '#ece2d8', baseboard: '#c8b4a0', accent: '#8b5cf6' },
  'hallway': { floor: '#b0a090', wall: '#e8ddd0', baseboard: '#c4b4a0', accent: '#9ca3af' },
  'foyer': { floor: '#b0a080', wall: '#ede5d8', baseboard: '#c8b8a0', accent: '#fbbf24' },
  'balcony': { floor: '#808880', wall: '#d0dcd4', baseboard: '#a0b0a8', accent: '#22d3ee' },
  'utility': { floor: '#989088', wall: '#ddd6cc', baseboard: '#b8b0a4', accent: '#a8a29e' },
  default: { floor: '#b0a090', wall: '#e8ddd0', baseboard: '#c4b4a0', accent: '#6b7280' },
};

/** Reusable box mesh */
function Box({ position, size, color, castShadow = true, receiveShadow = false, roughness = 0.7, metalness = 0 }) {
  return (
    <mesh position={position} castShadow={castShadow} receiveShadow={receiveShadow}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

/** Cylinder mesh */
function Cyl({ position, args, color, rotation, roughness = 0.6, metalness = 0 }) {
  return (
    <mesh position={position} rotation={rotation || [0, 0, 0]} castShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

/** Sphere mesh */
function Sph({ position, args, color, emissive, emissiveIntensity = 0 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={args} />
      <meshStandardMaterial color={color} emissive={emissive || color} emissiveIntensity={emissiveIntensity} roughness={0.3} />
    </mesh>
  );
}

/** Point light fixture */
function RoomLight({ position, color = '#fff5e0', intensity = 0.5 }) {
  return (
    <group position={position}>
      <pointLight color={color} intensity={intensity} distance={5} decay={2} />
      {/* Fixture */}
      <Cyl position={[0, 0, 0]} args={[0.15, 0.2, 0.06, 12]} color="#e8e0d4" />
      <Cyl position={[0, -0.06, 0]} args={[0.12, 0.08, 0.08, 12]} color="#fff8f0" roughness={0.2} />
    </group>
  );
}

/** Decorative plant */
function Plant({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Pot */}
      <Cyl position={[0, 0.1, 0]} args={[0.08, 0.12, 0.2, 8]} color="#b07050" roughness={0.9} />
      {/* Soil */}
      <Cyl position={[0, 0.21, 0]} args={[0.07, 0.07, 0.02, 8]} color="#4a3020" />
      {/* Leaves */}
      <Sph position={[0, 0.38, 0]} args={[0.14, 8, 6]} color="#3a7a30" />
      <Sph position={[0.06, 0.32, 0.04]} args={[0.1, 6, 4]} color="#4a8a40" />
      <Sph position={[-0.04, 0.34, -0.03]} args={[0.08, 6, 4]} color="#2a6a20" />
    </group>
  );
}

/** Framed picture on wall */
function WallArt({ position, rotation, width = 0.5, height = 0.7, color = '#3a4a5a' }) {
  return (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      {/* Frame */}
      <Box position={[0, 0, 0]} size={[width + 0.04, height + 0.04, 0.03]} color="#8b7355" roughness={0.5} />
      {/* Canvas */}
      <Box position={[0, 0, 0.016]} size={[width, height, 0.01]} color={color} roughness={0.9} />
    </group>
  );
}

/** Cushion / Pillow */
function Cushion({ position, color, rotation }) {
  return (
    <mesh position={position} rotation={rotation || [0, 0, 0]} castShadow>
      <boxGeometry args={[0.35, 0.12, 0.35]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}

/** Rug / Carpet */
function Rug({ position, width, depth, color }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} roughness={0.95} side={THREE.DoubleSide} />
    </mesh>
  );
}

function LivingRoomFurniture({ w, d }) {
  const sofaW = Math.min(2.2, w * 0.6);
  return (
    <>
      {/* Sofa */}
      <group position={[w * 0.5, 0, d * 0.15]}>
        {/* Seat */}
        <Box position={[0, 0.22, 0]} size={[sofaW, 0.16, 0.7]} color="#4a4250" />
        {/* Back */}
        <Box position={[0, 0.42, -0.3]} size={[sofaW, 0.28, 0.12]} color="#4a4250" />
        {/* Arms */}
        <Box position={[-sofaW / 2 + 0.06, 0.32, 0]} size={[0.12, 0.2, 0.7]} color="#4a4250" />
        <Box position={[sofaW / 2 - 0.06, 0.32, 0]} size={[0.12, 0.2, 0.7]} color="#4a4250" />
        {/* Cushions */}
        <Cushion position={[-0.4, 0.36, 0]} color="#7c6a8a" />
        <Cushion position={[0.4, 0.36, 0]} color="#8a7060" />
        <Cushion position={[0, 0.36, 0]} color="#6a7a6a" />
        {/* Legs */}
        <Box position={[-sofaW / 2 + 0.1, 0.06, 0.25]} size={[0.04, 0.12, 0.04]} color="#2a2020" />
        <Box position={[sofaW / 2 - 0.1, 0.06, 0.25]} size={[0.04, 0.12, 0.04]} color="#2a2020" />
        <Box position={[-sofaW / 2 + 0.1, 0.06, -0.25]} size={[0.04, 0.12, 0.04]} color="#2a2020" />
        <Box position={[sofaW / 2 - 0.1, 0.06, -0.25]} size={[0.04, 0.12, 0.04]} color="#2a2020" />
      </group>

      {/* Coffee table */}
      <group position={[w * 0.5, 0, d * 0.42]}>
        <Box position={[0, 0.22, 0]} size={[0.9, 0.04, 0.5]} color="#a07040" roughness={0.4} />
        <Box position={[-0.35, 0.1, -0.18]} size={[0.03, 0.2, 0.03]} color="#705030" metalness={0.2} />
        <Box position={[0.35, 0.1, -0.18]} size={[0.03, 0.2, 0.03]} color="#705030" metalness={0.2} />
        <Box position={[-0.35, 0.1, 0.18]} size={[0.03, 0.2, 0.03]} color="#705030" metalness={0.2} />
        <Box position={[0.35, 0.1, 0.18]} size={[0.03, 0.2, 0.03]} color="#705030" metalness={0.2} />
        {/* Books on table */}
        <Box position={[0.15, 0.27, 0.05]} size={[0.2, 0.06, 0.15]} color="#c0362c" />
        <Box position={[0.15, 0.31, 0.05]} size={[0.18, 0.04, 0.13]} color="#2a5a8a" />
      </group>

      {/* Rug */}
      <Rug position={[w * 0.5, 0.01, d * 0.35]} width={Math.min(2.6, w * 0.7)} depth={Math.min(1.8, d * 0.4)} color="#8a7060" />

      {/* TV stand */}
      <group position={[w * 0.5, 0, d * 0.88]}>
        <Box position={[0, 0.3, 0]} size={[Math.min(1.6, w * 0.5), 0.6, 0.35]} color="#3a3530" />
        {/* TV */}
        <Box position={[0, 0.75, -0.1]} size={[Math.min(1.2, w * 0.4), 0.7, 0.03]} color="#0a0a0a" roughness={0.1} />
        <Box position={[0, 0.75, -0.12]} size={[Math.min(1.18, w * 0.39), 0.68, 0.01]} color="#1a2040" roughness={0.05} metalness={0.3} />
      </group>

      {/* Side table with lamp */}
      <group position={[w * 0.12, 0, d * 0.12]}>
        <Cyl position={[0, 0.22, 0]} args={[0.18, 0.18, 0.44, 8]} color="#705840" />
        {/* Table lamp */}
        <Cyl position={[0, 0.48, 0]} args={[0.02, 0.02, 0.06, 8]} color="#c0a080" metalness={0.5} />
        <Cyl position={[0, 0.56, 0]} args={[0.06, 0.12, 0.14, 12]} color="#f0e8d8" roughness={0.3} />
        <pointLight position={[0, 0.6, 0]} color="#fff0d0" intensity={0.3} distance={3} />
      </group>

      {/* Plant */}
      <Plant position={[w * 0.88, 0, d * 0.1]} scale={1.2} />

      {/* Wall art */}
      <WallArt position={[w * 0.3, 1.5, 0.06]} width={0.7} height={0.5} color="#4a6070" />
      <WallArt position={[w * 0.65, 1.6, 0.06]} width={0.4} height={0.55} color="#706050" />

      {/* Ceiling light */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.45]} intensity={0.6} />
    </>
  );
}

function BedroomFurniture({ w, d }) {
  const bedW = Math.min(1.6, w * 0.55);
  return (
    <>
      {/* Bed frame */}
      <group position={[w * 0.5, 0, d * 0.55]}>
        {/* Frame */}
        <Box position={[0, 0.15, 0]} size={[bedW + 0.1, 0.3, 2.0]} color="#705030" roughness={0.5} />
        {/* Mattress */}
        <Box position={[0, 0.32, 0]} size={[bedW, 0.12, 1.9]} color="#f0ebe0" roughness={0.95} />
        {/* Pillows */}
        <Box position={[-0.3, 0.4, -0.78]} size={[0.45, 0.1, 0.3]} color="#e8e0d0" roughness={0.9} />
        <Box position={[0.3, 0.4, -0.78]} size={[0.45, 0.1, 0.3]} color="#e8e0d0" roughness={0.9} />
        {/* Blanket */}
        <Box position={[0, 0.38, 0.3]} size={[bedW - 0.05, 0.06, 1.2]} color="#7a6a8a" roughness={0.95} />
        {/* Headboard */}
        <Box position={[0, 0.7, -0.98]} size={[bedW + 0.12, 0.8, 0.06]} color="#604028" roughness={0.5} />
      </group>

      {/* Nightstand left */}
      <group position={[w * 0.5 - bedW / 2 - 0.35, 0, d * 0.32]}>
        <Box position={[0, 0.22, 0]} size={[0.4, 0.44, 0.35]} color="#705030" roughness={0.5} />
        {/* Drawer handle */}
        <Box position={[0, 0.22, 0.18]} size={[0.1, 0.02, 0.01]} color="#c0a080" metalness={0.6} />
        {/* Lamp */}
        <Cyl position={[0, 0.48, 0]} args={[0.02, 0.02, 0.05, 8]} color="#c0a080" metalness={0.5} />
        <Cyl position={[0, 0.54, 0]} args={[0.04, 0.1, 0.1, 12]} color="#f0e8d8" />
        <pointLight position={[0, 0.6, 0]} color="#fff0d0" intensity={0.2} distance={2.5} />
      </group>

      {/* Nightstand right */}
      <group position={[w * 0.5 + bedW / 2 + 0.35, 0, d * 0.32]}>
        <Box position={[0, 0.22, 0]} size={[0.4, 0.44, 0.35]} color="#705030" roughness={0.5} />
        <Box position={[0, 0.22, 0.18]} size={[0.1, 0.02, 0.01]} color="#c0a080" metalness={0.6} />
        {/* Clock */}
        <Cyl position={[0, 0.48, 0]} args={[0.06, 0.06, 0.04, 16]} color="#2a2a2a" rotation={[Math.PI / 2, 0, 0]} />
      </group>

      {/* Wardrobe */}
      {w > 2.5 && (
        <group position={[w * 0.9, 0, d * 0.5]}>
          <Box position={[0, 1.0, 0]} size={[0.55, 2.0, 1.2]} color="#604530" roughness={0.5} />
          {/* Door handles */}
          <Box position={[0.28, 1.0, -0.15]} size={[0.01, 0.12, 0.02]} color="#c0a080" metalness={0.6} />
          <Box position={[0.28, 1.0, 0.15]} size={[0.01, 0.12, 0.02]} color="#c0a080" metalness={0.6} />
        </group>
      )}

      {/* Rug by bed */}
      <Rug position={[w * 0.5, 0.01, d * 0.78]} width={bedW + 0.4} depth={0.6} color="#908070" />

      {/* Wall art */}
      <WallArt position={[w * 0.5, 1.7, d - 0.04]} rotation={[0, Math.PI, 0]} width={0.6} height={0.4} color="#5a7080" />

      {/* Ceiling light */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.5]} intensity={0.4} />
    </>
  );
}

function KitchenFurniture({ w, d }) {
  return (
    <>
      {/* Base cabinets along back wall */}
      <group position={[w * 0.5, 0, d * 0.92]}>
        <Box position={[0, 0.42, 0]} size={[w * 0.85, 0.84, 0.55]} color="#e0d4c4" roughness={0.6} />
        {/* Counter top */}
        <Box position={[0, 0.85, 0]} size={[w * 0.87, 0.04, 0.57]} color="#808888" roughness={0.2} metalness={0.1} />
        {/* Drawer handles */}
        {Array.from({ length: Math.floor(w * 0.85 / 0.5) }).map((_, i) => (
          <Box key={`kh${i}`} position={[-w * 0.35 + i * 0.5, 0.42, 0.28]} size={[0.08, 0.02, 0.01]} color="#b0a080" metalness={0.5} />
        ))}
        {/* Sink */}
        <Box position={[0, 0.84, 0.05]} size={[0.5, 0.08, 0.35]} color="#c0c8cc" roughness={0.15} metalness={0.4} />
        {/* Faucet */}
        <Cyl position={[0, 0.96, -0.08]} args={[0.015, 0.015, 0.12, 8]} color="#c0c4c8" metalness={0.8} />
      </group>

      {/* Upper cabinets */}
      <group position={[w * 0.5, 0, d * 0.95]}>
        <Box position={[0, 1.8, 0]} size={[w * 0.85, 0.6, 0.3]} color="#e0d4c4" roughness={0.6} />
      </group>

      {/* Refrigerator */}
      <Box position={[w * 0.08, 0.85, d * 0.9]} size={[0.65, 1.7, 0.6]} color="#d0d4d8" roughness={0.3} metalness={0.2} />

      {/* Island / dining counter */}
      {w > 2 && (
        <group position={[w * 0.5, 0, d * 0.4]}>
          <Box position={[0, 0.42, 0]} size={[1.2, 0.84, 0.55]} color="#d4c8b8" roughness={0.6} />
          <Box position={[0, 0.85, 0]} size={[1.22, 0.04, 0.57]} color="#707878" roughness={0.2} metalness={0.1} />
          {/* Stools */}
          <Cyl position={[-0.35, 0.3, -0.45]} args={[0.14, 0.14, 0.6, 8]} color="#3a3530" />
          <Cyl position={[0, 0.3, -0.45]} args={[0.14, 0.14, 0.6, 8]} color="#3a3530" />
          <Cyl position={[0.35, 0.3, -0.45]} args={[0.14, 0.14, 0.6, 8]} color="#3a3530" />
        </group>
      )}

      {/* Stove */}
      <group position={[w * 0.7, 0.87, d * 0.9]}>
        <Box position={[0, 0, 0]} size={[0.55, 0.04, 0.5]} color="#1a1a1a" roughness={0.2} metalness={0.3} />
        {/* Burners */}
        <Cyl position={[-0.12, 0.03, -0.1]} args={[0.06, 0.06, 0.01, 16]} color="#303030" metalness={0.5} />
        <Cyl position={[0.12, 0.03, -0.1]} args={[0.06, 0.06, 0.01, 16]} color="#303030" metalness={0.5} />
        <Cyl position={[-0.12, 0.03, 0.1]} args={[0.06, 0.06, 0.01, 16]} color="#303030" metalness={0.5} />
        <Cyl position={[0.12, 0.03, 0.1]} args={[0.06, 0.06, 0.01, 16]} color="#303030" metalness={0.5} />
      </group>

      {/* Ceiling light */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.5]} intensity={0.7} />
    </>
  );
}

function BathroomFurniture({ w, d }) {
  return (
    <>
      {/* Vanity */}
      <group position={[w * 0.35, 0, d * 0.08]}>
        <Box position={[0, 0.38, 0]} size={[0.7, 0.76, 0.4]} color="#e0d8cc" roughness={0.5} />
        {/* Counter */}
        <Box position={[0, 0.77, 0]} size={[0.72, 0.03, 0.42]} color="#d0d4d8" roughness={0.15} metalness={0.1} />
        {/* Sink basin */}
        <Cyl position={[0, 0.76, 0.05]} args={[0.16, 0.14, 0.06, 16]} color="#f0f4f8" roughness={0.1} />
        {/* Mirror */}
        <Box position={[0, 1.3, -0.04]} size={[0.5, 0.7, 0.02]} color="#a0b8c8" roughness={0.05} metalness={0.8} />
        {/* Faucet */}
        <Cyl position={[0, 0.84, -0.08]} args={[0.012, 0.012, 0.08, 8]} color="#c0c4c8" metalness={0.8} />
      </group>

      {/* Toilet */}
      <group position={[w * 0.75, 0, d * 0.15]}>
        <Box position={[0, 0.18, 0]} size={[0.35, 0.36, 0.45]} color="#f0f0f0" roughness={0.2} />
        {/* Tank */}
        <Box position={[0, 0.38, -0.18]} size={[0.3, 0.3, 0.12]} color="#f0f0f0" roughness={0.2} />
        {/* Seat */}
        <Box position={[0, 0.37, 0.05]} size={[0.33, 0.02, 0.35]} color="#f0f0f0" roughness={0.3} />
      </group>

      {/* Shower area */}
      {d > 1.5 && (
        <group position={[w * 0.5, 0, d * 0.78]}>
          {/* Glass panel */}
          <Box position={[-0.45, 1.0, 0]} size={[0.02, 2.0, 0.8]} color="#c0d8e8" roughness={0.05} metalness={0.1} />
          {/* Shower head */}
          <Cyl position={[0, 2.0, -0.3]} args={[0.08, 0.08, 0.02, 12]} color="#c0c4c8" metalness={0.8} />
          <Cyl position={[0, 1.5, -0.35]} args={[0.01, 0.01, 1.0, 6]} color="#c0c4c8" metalness={0.8} />
        </group>
      )}

      {/* Towel rack */}
      <Cyl position={[w - 0.06, 1.2, d * 0.5]} args={[0.008, 0.008, 0.5, 6]} color="#c0c4c8" metalness={0.8} rotation={[0, 0, Math.PI / 2]} />

      {/* Bath mat */}
      <Rug position={[w * 0.4, 0.01, d * 0.55]} width={0.5} depth={0.35} color="#e0d0c0" />

      {/* Ceiling light */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.4]} intensity={0.6} />
    </>
  );
}

function DiningRoomFurniture({ w, d }) {
  const tableW = Math.min(1.5, w * 0.5);
  const tableD = Math.min(0.9, d * 0.35);
  return (
    <>
      {/* Dining table */}
      <group position={[w * 0.5, 0, d * 0.5]}>
        <Box position={[0, 0.37, 0]} size={[tableW, 0.04, tableD]} color="#8a6838" roughness={0.4} />
        {/* Legs */}
        <Box position={[-tableW / 2 + 0.08, 0.18, -tableD / 2 + 0.08]} size={[0.05, 0.35, 0.05]} color="#6a4828" />
        <Box position={[tableW / 2 - 0.08, 0.18, -tableD / 2 + 0.08]} size={[0.05, 0.35, 0.05]} color="#6a4828" />
        <Box position={[-tableW / 2 + 0.08, 0.18, tableD / 2 - 0.08]} size={[0.05, 0.35, 0.05]} color="#6a4828" />
        <Box position={[tableW / 2 - 0.08, 0.18, tableD / 2 - 0.08]} size={[0.05, 0.35, 0.05]} color="#6a4828" />
        {/* Place settings */}
        <Cyl position={[-0.3, 0.4, 0]} args={[0.1, 0.1, 0.01, 16]} color="#f0f0f0" roughness={0.3} />
        <Cyl position={[0.3, 0.4, 0]} args={[0.1, 0.1, 0.01, 16]} color="#f0f0f0" roughness={0.3} />
        {/* Centerpiece / vase */}
        <Cyl position={[0, 0.45, 0]} args={[0.04, 0.06, 0.12, 8]} color="#c0a070" roughness={0.4} />
      </group>

      {/* Chairs */}
      {[-0.5, 0.5].map((xOff) => (
        <group key={`dc${xOff}`} position={[w * 0.5 + tableW * xOff * 0.7, 0, d * 0.5]}>
          <Box position={[0, 0.22, 0]} size={[0.4, 0.04, 0.38]} color="#6a5030" />
          <Box position={[0, 0.1, 0.15]} size={[0.04, 0.2, 0.04]} color="#6a5030" />
          <Box position={[0, 0.1, -0.15]} size={[0.04, 0.2, 0.04]} color="#6a5030" />
          <Box position={[xOff > 0 ? 0.02 : -0.02, 0.42, xOff > 0 ? 0.18 : -0.18]} size={[0.38, 0.36, 0.04]} color="#6a5030" />
        </group>
      ))}

      {/* Chandelier */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.15, d * 0.5]} intensity={0.5} />

      {/* Plant */}
      <Plant position={[w * 0.88, 0, d * 0.12]} />
    </>
  );
}

function GenericFurniture({ type, w, d }) {
  return (
    <>
      {/* Simple shelf */}
      <Box position={[w * 0.5, 1.2, 0.06]} size={[Math.min(1.0, w * 0.5), 0.04, 0.2]} color="#8a7050" />
      {/* Ceiling light */}
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.5]} intensity={0.3} />
    </>
  );
}

function Furniture({ type, roomWidth, roomDepth }) {
  const t = type?.toLowerCase() || '';
  const w = roomWidth;
  const d = roomDepth;

  if (t.includes('living')) return <LivingRoomFurniture w={w} d={d} />;
  if (t.includes('bedroom')) return <BedroomFurniture w={w} d={d} />;
  if (t.includes('kitchen')) return <KitchenFurniture w={w} d={d} />;
  if (t.includes('bathroom')) return <BathroomFurniture w={w} d={d} />;
  if (t.includes('dining')) return <DiningRoomFurniture w={w} d={d} />;
  if (t.includes('hallway') || t.includes('foyer') || t.includes('balcony')) return <GenericFurniture type={t} w={w} d={d} />;
  return <GenericFurniture type={t} w={w} d={d} />;
}

function Wall({ position, size, color = '#e8e4df' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}

function Baseboard({ position, size, color }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}

/** Creates a THREE.Shape from polygon points (in 3D xz plane mapped to 2D xy for Shape) */
function useRoomShape(points, scale, centerX, centerZ) {
  return useMemo(() => {
    if (!points || points.length < 3) return null;
    const shape = new THREE.Shape();
    const pts = points.map((p) => ({
      x: p.x * scale - centerX,
      z: p.y * scale - centerZ,
    }));
    shape.moveTo(pts[0].x, pts[0].z);
    for (let i = 1; i < pts.length; i++) {
      shape.lineTo(pts[i].x, pts[i].z);
    }
    shape.closePath();
    return { shape, pts };
  }, [points, scale, centerX, centerZ]);
}

/** Polygon wall segment */
function PolygonWall({ p1, p2, height, hasDoor, wallColor = '#e8e4df' }) {
  const dx = p2.x - p1.x;
  const dz = p2.z - p1.z;
  const len = Math.sqrt(dx * dx + dz * dz);
  if (len < 0.05) return null;

  const cx = (p1.x + p2.x) / 2;
  const cz = (p1.z + p2.z) / 2;
  const angle = Math.atan2(dz, dx);

  if (hasDoor) {
    const gapWidth = 0.6;
    const sideLen = (len - gapWidth) / 2;
    if (sideLen <= 0.05) return null;
    const offset = (sideLen + gapWidth) / 2;
    return (
      <>
        <mesh position={[cx - Math.cos(angle) * offset, height / 2, cz - Math.sin(angle) * offset]} rotation={[0, -angle, 0]} castShadow receiveShadow>
          <boxGeometry args={[sideLen, height, WALL_THICKNESS]} />
          <meshStandardMaterial color={wallColor} roughness={0.85} />
        </mesh>
        <mesh position={[cx, height * 0.85, cz]} rotation={[0, -angle, 0]} castShadow>
          <boxGeometry args={[gapWidth + 0.06, height * 0.15, WALL_THICKNESS + 0.02]} />
          <meshStandardMaterial color="#705030" roughness={0.5} />
        </mesh>
        <mesh position={[cx + Math.cos(angle) * offset, height / 2, cz + Math.sin(angle) * offset]} rotation={[0, -angle, 0]} castShadow receiveShadow>
          <boxGeometry args={[sideLen, height, WALL_THICKNESS]} />
          <meshStandardMaterial color={wallColor} roughness={0.85} />
        </mesh>
      </>
    );
  }

  return (
    <mesh position={[cx, height / 2, cz]} rotation={[0, -angle, 0]} castShadow receiveShadow>
      <boxGeometry args={[len, height, WALL_THICKNESS]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
  );
}

export default function Room({ room, centerX, centerZ }) {
  const w = (room.width || 0) * SCALE;
  const d = (room.height || 0) * SCALE;
  const roomType = room.type?.toLowerCase() || '';
  const matKey = Object.keys(ROOM_MATERIALS).find((k) => roomType.includes(k)) || 'default';
  const mat = ROOM_MATERIALS[matKey];

  const isBalcony = roomType.includes('balcony');
  const wallH = isBalcony ? 1.0 : WALL_HEIGHT;

  const hasPolygon = room.points && room.points.length >= 3;
  const roomShape = useRoomShape(hasPolygon ? room.points : null, SCALE, centerX, centerZ);

  // Door wall indices for this room
  const doorWalls = useMemo(() => {
    const set = new Set();
    (room.doors || []).forEach((d) => set.add(d.wallIndex));
    return set;
  }, [room.doors]);

  if (hasPolygon && roomShape) {
    // Polygon-based room
    const { shape, pts } = roomShape;
    return (
      <group>
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} receiveShadow>
          <shapeGeometry args={[shape]} />
          <meshStandardMaterial color={mat.floor} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>

        {/* Walls along each polygon edge */}
        {pts.map((pt, i) => {
          const next = pts[(i + 1) % pts.length];
          return (
            <PolygonWall
              key={`wall-${i}`}
              p1={pt}
              p2={next}
              height={wallH}
              hasDoor={doorWalls.has(i)}
              wallColor={mat.wall}
            />
          );
        })}

        {/* Ceiling */}
        {!isBalcony && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WALL_HEIGHT, 0]}>
            <shapeGeometry args={[shape]} />
            <meshStandardMaterial color="#f8f4f0" side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Furniture — placed relative to bounding box center */}
        <group position={[(room.x || 0) * SCALE - centerX, 0, (room.y || 0) * SCALE - centerZ]}>
          <Furniture type={roomType} roomWidth={w} roomDepth={d} />
          <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.5]} intensity={0.4} />
        </group>
      </group>
    );
  }

  // Fallback: rectangle-based room
  const offsetX = (room.x || 0) * SCALE - centerX;
  const offsetZ = (room.y || 0) * SCALE - centerZ;
  const baseH = 0.08;

  return (
    <group position={[offsetX, 0, offsetZ]}>
      <mesh position={[w / 2, 0.005, d / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color={mat.floor} roughness={0.8} />
      </mesh>

      {w > 0.3 && d > 0.3 && (
        <>
          <Wall position={[w / 2, wallH / 2, 0]} size={[w, wallH, WALL_THICKNESS]} color={mat.wall} />
          <Wall position={[w / 2, wallH / 2, d]} size={[w, wallH, WALL_THICKNESS]} color={mat.wall} />
          <Wall position={[0, wallH / 2, d / 2]} size={[WALL_THICKNESS, wallH, d]} color={mat.wall} />
          <Wall position={[w, wallH / 2, d / 2]} size={[WALL_THICKNESS, wallH, d]} color={mat.wall} />
          <Baseboard position={[w / 2, baseH / 2, WALL_THICKNESS / 2 + 0.005]} size={[w - WALL_THICKNESS, baseH, 0.02]} color={mat.baseboard} />
          <Baseboard position={[w / 2, baseH / 2, d - WALL_THICKNESS / 2 - 0.005]} size={[w - WALL_THICKNESS, baseH, 0.02]} color={mat.baseboard} />
        </>
      )}

      {!isBalcony && w > 0.5 && d > 0.5 && (
        <mesh position={[w / 2, WALL_HEIGHT, d / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[w - WALL_THICKNESS * 2, d - WALL_THICKNESS * 2]} />
          <meshStandardMaterial color="#f8f4f0" side={THREE.DoubleSide} />
        </mesh>
      )}

      <Furniture type={roomType} roomWidth={w} roomDepth={d} />
      <RoomLight position={[w * 0.5, WALL_HEIGHT - 0.1, d * 0.5]} intensity={0.4} />
    </group>
  );
}

Room.calculateCenter = function (rooms) {
  if (!rooms || rooms.length === 0) return { x: 0, z: 0, size: 8 };
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  rooms.forEach((r) => {
    if (r.points && r.points.length >= 3) {
      r.points.forEach((p) => {
        const px = p.x * SCALE;
        const pz = p.y * SCALE;
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minZ = Math.min(minZ, pz);
        maxZ = Math.max(maxZ, pz);
      });
    } else {
      const rx = (r.x || 0) * SCALE;
      const rz = (r.y || 0) * SCALE;
      minX = Math.min(minX, rx);
      maxX = Math.max(maxX, rx + (r.width || 0) * SCALE);
      minZ = Math.min(minZ, rz);
      maxZ = Math.max(maxZ, rz + (r.height || 0) * SCALE);
    }
  });
  return {
    x: (minX + maxX) / 2,
    z: (minZ + maxZ) / 2,
    size: Math.max(maxX - minX, maxZ - minZ),
  };
};


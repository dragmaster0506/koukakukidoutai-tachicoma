import { forwardRef, RefObject } from 'react'
import * as THREE from 'three'
import Eyes from './Eyes'

interface HeadProps {
  eyeMatRefs: [
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
  ]
}

/**
 * Tachikoma head structure (from SAC reference):
 * - Wide, slightly flattened dome/box shape (wider X than Y)
 * - Front face: 3 large spherical sensor eyes in a HORIZONTAL ROW
 * - Below eyes: protruding snout with 50mm grenade launcher barrel
 * - Dark side panels / trim details
 */
const Head = forwardRef<THREE.Group | null, HeadProps>(({ eyeMatRefs }, ref) => {
  return (
    <group ref={ref} position={[0, 0.3, -0.9]}>

      {/* Main head dome - wide and slightly flat */}
      <mesh scale={[1.25, 0.88, 1.0]} castShadow>
        <sphereGeometry args={[0.5, 32, 24]} />
        <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.28} envMapIntensity={1.2} />
      </mesh>

      {/* Top ridge / dorsal panel */}
      <mesh position={[0, 0.42, 0.0]} castShadow>
        <boxGeometry args={[0.75, 0.07, 0.55]} />
        <meshStandardMaterial color="#4A80BB" metalness={0.45} roughness={0.3} />
      </mesh>

      {/* Left side armor panel */}
      <mesh position={[-0.57, 0.0, 0.0]} castShadow>
        <boxGeometry args={[0.07, 0.52, 0.56]} />
        <meshStandardMaterial color="#3A6FA8" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Right side armor panel */}
      <mesh position={[0.57, 0.0, 0.0]} castShadow>
        <boxGeometry args={[0.07, 0.52, 0.56]} />
        <meshStandardMaterial color="#3A6FA8" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Front face panel - flat plate behind the eyes */}
      <mesh position={[0, 0.08, -0.47]} castShadow>
        <boxGeometry args={[0.95, 0.42, 0.04]} />
        <meshStandardMaterial color="#3A6FA8" metalness={0.5} roughness={0.25} />
      </mesh>

      {/* Three sensor eyes in a horizontal row */}
      <Eyes matRefs={eyeMatRefs} />

      {/* ── Snout / proboscis ──
          Protrudes below the eye row, contains 50mm grenade launcher */}

      {/* Snout housing - tapers from head to muzzle end */}
      <group position={[0, -0.27, -0.38]}>
        {/* Housing body - wider at base, narrower toward muzzle */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.10, 0.16, 0.20, 14]} />
          <meshStandardMaterial color="#1A2540" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Barrel recess ring at face of snout */}
        <mesh position={[0, 0, -0.10]}>
          <torusGeometry args={[0.065, 0.022, 8, 18]} />
          <meshStandardMaterial color="#0A1018" metalness={0.85} roughness={0.15} />
        </mesh>

        {/* Gun barrel - extends forward from snout */}
        <mesh position={[0, 0, -0.30]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.050, 0.060, 0.38, 12]} />
          <meshStandardMaterial color="#0D1828" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Muzzle brake at tip */}
        <mesh position={[0, 0, -0.50]} castShadow>
          <torusGeometry args={[0.052, 0.018, 7, 16]} />
          <meshStandardMaterial color="#0A1018" metalness={0.85} roughness={0.15} />
        </mesh>

        {/* Snout side detail nubs */}
        <mesh position={[-0.14, 0, -0.05]} castShadow>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0.14, 0, -0.05]} castShadow>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

    </group>
  )
})

Head.displayName = 'Head'
export default Head

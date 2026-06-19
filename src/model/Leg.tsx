import { forwardRef } from 'react'
import * as THREE from 'three'

interface LegProps {
  isFront?: boolean
}

const Leg = forwardRef<THREE.Group | null, LegProps>(({ isFront = false }, ref) => {
  const _isFront = isFront
  return (
    <group ref={ref}>
      {/* Upper segment (thigh) - angled outward and downward */}
      <group rotation={[_isFront ? -0.3 : 0.25, 0, 0]}>
        <mesh position={[0, -0.275, 0]} castShadow>
          <cylinderGeometry args={[0.095, 0.075, 0.55, 12]} />
          <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
        </mesh>

        {/* Upper joint ball */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.10, 16, 16]} />
          <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Mid joint */}
        <mesh position={[0, -0.55, 0]} castShadow>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Mid segment (shin) */}
        <group position={[0, -0.55, 0]} rotation={[_isFront ? 0.5 : -0.4, 0, 0]}>
          <mesh position={[0, -0.25, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.06, 0.50, 12]} />
            <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
          </mesh>

          {/* Lower joint */}
          <mesh position={[0, -0.50, 0]} castShadow>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} />
          </mesh>

          {/* Lower segment (ankle) */}
          <group position={[0, -0.50, 0]} rotation={[_isFront ? -0.3 : 0.2, 0, 0]}>
            <mesh position={[0, -0.175, 0]} castShadow>
              <cylinderGeometry args={[0.065, 0.055, 0.35, 12]} />
              <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
            </mesh>

            {/* Wheel group at ankle tip */}
            <group position={[0, -0.35, 0]}>
              {/* Torus wheel */}
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <torusGeometry args={[0.09, 0.035, 12, 24]} />
                <meshStandardMaterial color="#1A2540" metalness={0.6} roughness={0.4} side={THREE.DoubleSide} />
              </mesh>
              {/* Wheel hub */}
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
                <meshStandardMaterial color="#E8EEF4" metalness={0.2} roughness={0.45} />
              </mesh>

              {/* 3 toes fanned out */}
              {([-0.5, 0, 0.5] as number[]).map((angle, i) => (
                <group key={i} rotation={[angle * 0.5, 0, 0]}>
                  <mesh position={[0, -0.10, 0.06 * Math.sign(angle === 0 ? 0.01 : angle)]} castShadow>
                    <cylinderGeometry args={[0.025, 0.02, 0.18, 8]} />
                    <meshStandardMaterial color="#5B9BD5" metalness={0.35} roughness={0.30} side={THREE.DoubleSide} />
                  </mesh>
                  <mesh position={[0, -0.20, 0.10 * Math.sign(angle === 0 ? 0.01 : angle)]} castShadow>
                    <sphereGeometry args={[0.03, 8, 8]} />
                    <meshStandardMaterial color="#E8EEF4" metalness={0.2} roughness={0.45} />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  )
})

Leg.displayName = 'Leg'
export default Leg

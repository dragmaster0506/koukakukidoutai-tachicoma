import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import Body from './Body'
import Head from './Head'
import Legs from './Legs'
import Arms from './Arms'
import useIdleAnimation from '../animations/useIdleAnimation'
import useLegAnimation from '../animations/useLegAnimation'

export default function Tachikoma() {
  // Root group for body bob animation
  const rootGroupRef = useRef<THREE.Group>(null)

  // Head group for look-around animation
  const headRef = useRef<THREE.Group>(null)

  // Eye material refs (4 eyes: 3 on head + 1 on abdomen)
  const e1 = useRef<THREE.MeshStandardMaterial>(null)
  const e2 = useRef<THREE.MeshStandardMaterial>(null)
  const e3 = useRef<THREE.MeshStandardMaterial>(null)
  const e4 = useRef<THREE.MeshStandardMaterial>(null)

  // Leg group refs (4 legs)
  const lfl = useRef<THREE.Group>(null)
  const lfr = useRef<THREE.Group>(null)
  const lrl = useRef<THREE.Group>(null)
  const lrr = useRef<THREE.Group>(null)

  useIdleAnimation({
    bodyGroup: rootGroupRef,
    eyeMaterials: [e1, e2, e3, e4],
  })

  useLegAnimation({
    legs: [lfl, lfr, lrl, lrr],
    headGroup: headRef,
  })

  useFrame(() => {
    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.z = Math.sin(Date.now() * 0.0003) * 0.008
    }
  })

  const eyeMatRefs: [
    React.RefObject<THREE.MeshStandardMaterial | null>,
    React.RefObject<THREE.MeshStandardMaterial | null>,
    React.RefObject<THREE.MeshStandardMaterial | null>,
    React.RefObject<THREE.MeshStandardMaterial | null>,
  ] = [e1, e2, e3, e4]

  const legRefs: [
    React.RefObject<THREE.Group | null>,
    React.RefObject<THREE.Group | null>,
    React.RefObject<THREE.Group | null>,
    React.RefObject<THREE.Group | null>,
  ] = [lfl, lfr, lrl, lrr]

  return (
    <group ref={rootGroupRef} position={[0, 1.0, 0]}>
      <Body />
      <Head ref={headRef} eyeMatRefs={eyeMatRefs} />
      <Legs legRefs={legRefs} />
      <Arms />
    </group>
  )
}

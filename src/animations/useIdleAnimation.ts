import { useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

interface IdleAnimationRefs {
  bodyGroup: React.RefObject<THREE.Group | null>
  eyeMaterials: Array<React.RefObject<THREE.MeshStandardMaterial | null>>
}

export default function useIdleAnimation({ bodyGroup, eyeMaterials }: IdleAnimationRefs) {
  useEffect(() => {
    const tls: gsap.core.Timeline[] = []

    if (bodyGroup.current) {
      const bodyTl = gsap.timeline({ repeat: -1, yoyo: true })
      bodyTl.to(bodyGroup.current.position, {
        y: 0.08,
        duration: 2.8,
        ease: 'sine.inOut',
      })
      tls.push(bodyTl)
    }

    eyeMaterials.forEach((matRef) => {
      if (!matRef.current) return
      const eyeTl = gsap.timeline({ repeat: -1, yoyo: true })
      eyeTl.to(matRef.current, {
        emissiveIntensity: 1.2,
        duration: 1.6 + Math.random() * 0.4,
        ease: 'power2.inOut',
      })
      tls.push(eyeTl)
    })

    return () => {
      tls.forEach((tl) => tl.kill())
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

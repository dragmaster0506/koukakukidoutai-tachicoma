import { useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

interface LegAnimationRefs {
  legs: Array<React.RefObject<THREE.Group | null>>
  headGroup: React.RefObject<THREE.Group | null>
}

export default function useLegAnimation({ legs, headGroup }: LegAnimationRefs) {
  useEffect(() => {
    const tls: gsap.core.Tween[] = []

    legs.forEach((legRef, i) => {
      if (!legRef.current) return
      const tween = gsap.to(legRef.current.rotation, {
        x: `+=${0.04}`,
        duration: 3.2 + i * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
      tls.push(tween)
    })

    // Head look-around behavior
    const scheduleLookAround = () => {
      if (!headGroup.current) return
      const delay = 8 + Math.random() * 6
      gsap.delayedCall(delay, () => {
        if (!headGroup.current) return
        const direction = Math.random() > 0.5 ? 1 : -1
        gsap.to(headGroup.current.rotation, {
          y: direction * (0.25 + Math.random() * 0.15),
          duration: 0.7,
          ease: 'power2.out',
          onComplete: () => {
            gsap.to(headGroup.current!.rotation, {
              y: 0,
              duration: 1.0,
              ease: 'power2.inOut',
              onComplete: scheduleLookAround,
            })
          },
        })
      })
    }

    scheduleLookAround()

    return () => {
      tls.forEach((t) => t.kill())
      gsap.killTweensOf(headGroup.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'
import { WatchMenu } from '@/components/watch-menu'
import { ComputerScreen } from '@/components/computer-screen'

function Player() {
  const { camera } = useThree()
  const [moveState, setMoveState] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
  })
  
  const rotationAngle = useRef(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          setMoveState((prev) => ({ ...prev, forward: true }))
          break
        case 'ArrowDown':
          setMoveState((prev) => ({ ...prev, backward: true }))
          break
        case 'ArrowLeft':
          setMoveState((prev) => ({ ...prev, left: true }))
          break
        case 'ArrowRight':
          setMoveState((prev) => ({ ...prev, right: true }))
          break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          setMoveState((prev) => ({ ...prev, forward: false }))
          break
        case 'ArrowDown':
          setMoveState((prev) => ({ ...prev, backward: false }))
          break
        case 'ArrowLeft':
          setMoveState((prev) => ({ ...prev, left: false }))
          break
        case 'ArrowRight':
          setMoveState((prev) => ({ ...prev, right: false }))
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  useFrame(() => {
    const speed = 0.1
    const rotationSpeed = 0.03
    
    if (moveState.left) {
      rotationAngle.current += rotationSpeed
    }
    if (moveState.right) {
      rotationAngle.current -= rotationSpeed
    }
    
    // Set camera rotation on Z axis (roll)
    camera.rotation.x = 0
    camera.rotation.y = rotationAngle.current

    const moveDirection = new THREE.Vector3()
    
    if (moveState.forward) {
      // Move forward (negative Z direction in camera space)
      moveDirection.z = -speed
    }
    if (moveState.backward) {
      // Move backward (positive Z direction in camera space)
      moveDirection.z = speed
    }

    // Apply the movement in world space considering camera rotation
    moveDirection.applyQuaternion(camera.quaternion)
    const newPosition = camera.position.clone().add(moveDirection)
    
    const wallBoundary = 14.5
    const minX = -wallBoundary
    const maxX = wallBoundary
    const minZ = -wallBoundary
    const maxZ = wallBoundary
    
    // Only move if not hitting walls
    if (newPosition.x > minX && newPosition.x < maxX) {
      camera.position.x = newPosition.x
    }
    if (newPosition.z > minZ && newPosition.z < maxZ) {
      camera.position.z = newPosition.z
    }

    // Keep player above ground
    camera.position.y = 1.6
  })

  return null
}

function Room() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#444444" />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#555555" />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 2.5, -15]}>
        <boxGeometry args={[30, 5, 0.5]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      <mesh position={[0, 2.5, 15]}>
        <boxGeometry args={[30, 5, 0.5]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      <mesh position={[-15, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[30, 5, 0.5]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      <mesh position={[15, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[30, 5, 0.5]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
    </group>
  )
}

function Desk({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Desk surface */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[2, 0.1, 1.5]} />
        <meshStandardMaterial color="#8B7355" />
      </mesh>
      
      {/* Desk legs */}
      <mesh position={[-0.8, 0.4, -0.6]}>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      <mesh position={[0.8, 0.4, -0.6]}>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      <mesh position={[-0.8, 0.4, 0.6]}>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      <mesh position={[0.8, 0.4, 0.6]}>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
    </group>
  )
}

function Computer({ position, id, rotation}: { position: [number, number, number]; id: number }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Monitor */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.8, 0.6, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Screen */}
      <mesh position={[0, 1.4, 0.051]}>
        <planeGeometry args={[0.7, 0.5]} />
        <meshBasicMaterial color="#003300" />
      </mesh>

      {/* Monitor stand */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.05, 0.1, 0.2, 8]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Keyboard */}
      <mesh position={[0, 0.86, 0.3]} castShadow>
        <boxGeometry args={[0.5, 0.02, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}

export default function Page() {
  const [showWatch, setShowWatch] = useState(false)
  const [activeComputer, setActiveComputer] = useState<number | null>(null)
  const [nearestComputer, setNearestComputer] = useState<number | null>(null)
  const cameraRef = useRef<THREE.Camera | null>(null)

  // Computer positions in the room
  const computerPositions: [number, number, number][] = [
    [-10, 0, -14],  // Top-left
    [10, 0, -14],   // Top-right
    [-10, 0, 14],   // Bottom-left
    [10, 0, 14],    // Bottom-right
  ]

  // Face each computer toward room center (Y axis rotation)
const computerRotations = computerPositions.map(([x, , z]) => [0, Math.atan2(-x, -z) + Math.PI, 0]);

{computerPositions.map((pos, idx) => (
  <group key={idx}>
    <Desk position={pos} />
    <Computer position={pos} id={idx} rotation={computerRotations[idx]} />
  </group>
))}

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault()
        if (!activeComputer) {
          setShowWatch((prev) => !prev)
        }
      } else if (e.key === 'Escape') {
        if (activeComputer !== null) {
          setActiveComputer(null)
        } else {
          setShowWatch(false)
        }
      } else if (e.key === 'Enter') {
        if (nearestComputer !== null && activeComputer === null) {
          setActiveComputer(nearestComputer)
          setShowWatch(false)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nearestComputer, activeComputer])

  return (
    <div className="w-full h-screen bg-black">
      <Canvas
        shadows
        camera={{ position: [0, 1.6, 5], fov: 75 }}
        onCreated={({ camera }) => {
          cameraRef.current = camera
        }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[0, 10, 0]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 4.5, 0]} intensity={1.5} distance={35} />
        <pointLight position={[-10, 3, -10]} intensity={0.8} distance={20} color="#ffffff" />
        <pointLight position={[10, 3, -10]} intensity={0.8} distance={20} color="#ffffff" />
        <pointLight position={[-10, 3, 10]} intensity={0.8} distance={20} color="#ffffff" />
        <pointLight position={[10, 3, 10]} intensity={0.8} distance={20} color="#ffffff" />

        <Room />
        
        {/* Desks and Computers */}
        {computerPositions.map((pos, idx) => (
          <group key={idx}>
            <Desk position={pos} />
            <Computer position={pos} id={idx} />
          </group>
        ))}

        <Player />
        
        {/* Check proximity to computers */}
        <ProximityChecker
          cameraRef={cameraRef}
          computerPositions={computerPositions}
          onNearestChange={setNearestComputer}
        />
      </Canvas>

      {/* UI Overlays */}
      {showWatch && <WatchMenu onClose={() => setShowWatch(false)} />}
      {activeComputer !== null && (
        <ComputerScreen
          computerId={activeComputer}
          onClose={() => setActiveComputer(null)}
        />
      )}

      {/* Proximity indicator */}
      {nearestComputer !== null && activeComputer === null && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-green-400 px-6 py-3 rounded font-mono text-sm border border-green-600">
          Press ENTER to access Computer {nearestComputer + 1}
        </div>
      )}

      {/* Controls HUD */}
      <div className="absolute top-4 left-4 bg-black/80 text-green-400 p-4 rounded font-mono text-xs border border-green-600">
        <div className="mb-2 font-bold text-green-300">CONTROLS</div>
        <div>Arrow Keys: Move</div>
        <div>SPACE: Watch Menu</div>
        <div>ENTER: Access Computer</div>
        <div>ESC: Close Menu</div>
      </div>
    </div>
  )
}

function ProximityChecker({
  cameraRef,
  computerPositions,
  onNearestChange,
}: {
  cameraRef: React.RefObject<THREE.Camera | null>
  computerPositions: [number, number, number][]
  onNearestChange: (id: number | null) => void
}) {
  useFrame(() => {
    if (!cameraRef.current) return

    const cameraPos = cameraRef.current.position
    const proximityThreshold = 3

    let nearest = null
    let minDistance = proximityThreshold

    computerPositions.forEach((pos, idx) => {
      const distance = Math.sqrt(
        Math.pow(cameraPos.x - pos[0], 2) +
        Math.pow(cameraPos.z - pos[2], 2)
      )

      if (distance < minDistance) {
        minDistance = distance
        nearest = idx
      }
    })

    onNearestChange(nearest)
  })

  return null
}

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralGrid = () => {
  const pointsRef = useRef(null);
  const linesRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  // Listen to mouse movement to tilt network towards cursor
  useMemo(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate 70 node positions
  const count = 70;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6; // X
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6; // Y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4; // Z
    }
    return arr;
  }, []);

  // Render loop updates
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (pointsRef.current && linesRef.current) {
      // Spin the entire network
      pointsRef.current.rotation.y = time * 0.04;
      pointsRef.current.rotation.x = time * 0.025;
      linesRef.current.rotation.y = time * 0.04;
      linesRef.current.rotation.x = time * 0.025;

      // Mouse lag tracking for organic feel
      pointsRef.current.position.x += (mouse.current.x * 0.3 - pointsRef.current.position.x) * 0.05;
      pointsRef.current.position.y += (mouse.current.y * 0.3 - pointsRef.current.position.y) * 0.05;
      linesRef.current.position.x += (mouse.current.x * 0.3 - linesRef.current.position.x) * 0.05;
      linesRef.current.position.y += (mouse.current.y * 0.3 - linesRef.current.position.y) * 0.05;
    }
  });

  // Calculate lines between nearby nodes
  const lineIndices = useMemo(() => {
    const indices = [];
    const threshold = 1.6;

    for (let i = 0; i < count; i++) {
      const x1 = positions[i * 3];
      const y1 = positions[i * 3 + 1];
      const z1 = positions[i * 3 + 2];

      for (let j = i + 1; j < count; j++) {
        const x2 = positions[j * 3];
        const y2 = positions[j * 3 + 1];
        const z2 = positions[j * 3 + 2];

        // Euclidean distance
        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
        if (dist < threshold) {
          indices.push(i, j);
        }
      }
    }
    return new Uint16Array(indices);
  }, [positions]);

  return (
    <group>
      {/* Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#818cf8"
          size={0.065}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.65}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Node connecting lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="index"
            args={[lineIndices, 1]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#6366f1"
          transparent={true}
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 3], fov: 75 }} style={{ background: 'transparent' }}>
        <NeuralGrid />
      </Canvas>
    </div>
  );
};

export default Background3D;

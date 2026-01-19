'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron } from '@react-three/drei';
import { useRef } from 'react';
import { useTheme } from 'next-themes';

function FloatingShape({ theme }) {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.x += delta * 0.1;
        meshRef.current.rotation.y += delta * 0.15;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Icosahedron args={[1, 1]} ref={meshRef} scale={1.5}>
                <meshBasicMaterial
                    color={theme === 'dark' ? '#333' : '#e5e5e5'}
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </Icosahedron>
        </Float>
    );
}

function SmallShape({ position, scale, theme }) {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.x -= delta * 0.1;
        meshRef.current.rotation.z += delta * 0.1;
    });

    return (
        <Float speed={3} rotationIntensity={2} floatIntensity={2}>
            <Icosahedron args={[1, 0]} ref={meshRef} position={position} scale={scale}>
                <meshBasicMaterial
                    color={theme === 'dark' ? '#444' : '#d4d4d4'}
                    wireframe
                    transparent
                    opacity={0.4}
                />
            </Icosahedron>
        </Float>
    )
}

export default function HeroScene() {
    const { theme } = useTheme();

    return (
        <div className="absolute inset-0 z-[-1] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <FloatingShape theme={theme} />
                <SmallShape position={[2, 1, -1]} scale={0.5} theme={theme} />
                <SmallShape position={[-2, -1, 0]} scale={0.7} theme={theme} />
                <SmallShape position={[1.5, -2, -2]} scale={0.4} theme={theme} />
            </Canvas>
        </div>
    );
}

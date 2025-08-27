import React, { useRef, useMemo, forwardRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const colorCodeMap = {
  W: '#FFFFFF', G: '#009B48', R: '#B71234',
  B: '#0046AD', O: '#FF5800', Y: '#FFD500', default: '#2a2a2a'
};

const moveConfig = {
    'U': { axis: 'y', cubies: (p) => p.y > 0.5, direction: -1 }, 'U\'': { axis: 'y', cubies: (p) => p.y > 0.5, direction: 1 },
    'D': { axis: 'y', cubies: (p) => p.y < -0.5, direction: 1 }, 'D\'': { axis: 'y', cubies: (p) => p.y < -0.5, direction: -1 },
    'L': { axis: 'x', cubies: (p) => p.x < -0.5, direction: 1 }, 'L\'': { axis: 'x', cubies: (p) => p.x < -0.5, direction: -1 },
    'R': { axis: 'x', cubies: (p) => p.x > 0.5, direction: -1 }, 'R\'': { axis: 'x', cubies: (p) => p.x > 0.5, direction: 1 },
    'F': { axis: 'z', cubies: (p) => p.z > 0.5, direction: -1 }, 'F\'': { axis: 'z', cubies: (p) => p.z > 0.5, direction: 1 },
    'B': { axis: 'z', cubies: (p) => p.z < -0.5, direction: 1 }, 'B\'': { axis: 'z', cubies: (p) => p.z < -0.5, direction: -1 },
};

const Cubie = forwardRef(({ position, colors, onStickerClick }, ref) => {
    const handleClick = (e) => {
        e.stopPropagation();
        if (onStickerClick) {
            const faceIndex = Math.floor(e.faceIndex / 2);
            onStickerClick(position, faceIndex);
        }
    };
    return (
        <group ref={ref} position={position} onClick={handleClick}>
            <Box args={[0.98, 0.98, 0.98]}>
                {[...Array(6)].map((_, i) => <meshStandardMaterial key={i} attach={`material-${i}`} color={colors[i]} />)}
            </Box>
        </group>
    );
});

function AnimatedCube({ cubeState, currentAnimation, onAnimationComplete, onStickerClick, animationSpeed }) {
    const animationGroupRef = useRef();

    useFrame((state, delta) => {
        if (!currentAnimation) return;

        const group = animationGroupRef.current;
        const config = moveConfig[currentAnimation.move];
        const targetRotation = (Math.PI / 2) * config.direction;
        
        // Use the animationSpeed prop here
        group.rotation[config.axis] += delta * animationSpeed * config.direction;

        if (Math.abs(group.rotation[config.axis]) >= Math.abs(targetRotation)) {
            onAnimationComplete();
        }
    });

    const { animatingCubies, staticCubies } = useMemo(() => {
        const getSticker = (face, row, col) => cubeState[face][row * 3 + col];
        const allCubiesData = [];
        for (let y = -1; y <= 1; y++) {
            for (let x = -1; x <= 1; x++) {
                for (let z = -1; z <= 1; z++) {
                    if (x === 0 && y === 0 && z === 0) continue;
                    const defaultColor = colorCodeMap.default;
                    const colors = [defaultColor, defaultColor, defaultColor, defaultColor, defaultColor, defaultColor];
                    if (x === 1) colors[0] = colorCodeMap[getSticker('R', 1 - y, 1 - z)];
                    if (x === -1) colors[1] = colorCodeMap[getSticker('L', 1 - y, 1 + z)];
                    if (y === 1) colors[2] = colorCodeMap[getSticker('U', 1 + z, 1 + x)];
                    if (y === -1) colors[3] = colorCodeMap[getSticker('D', 1 - z, 1 + x)];
                    if (z === 1) colors[4] = colorCodeMap[getSticker('F', 1 - y, 1 + x)];
                    if (z === -1) colors[5] = colorCodeMap[getSticker('B', 1 - y, 1 - x)];
                    allCubiesData.push({ key: `${x}-${y}-${z}`, position: [x * 1.05, y * 1.05, z * 1.05], colors });
                }
            }
        }
        if (currentAnimation) {
            const config = moveConfig[currentAnimation.move];
            return {
                animatingCubies: allCubiesData.filter(c => config.cubies(new THREE.Vector3(...c.position))),
                staticCubies: allCubiesData.filter(c => !config.cubies(new THREE.Vector3(...c.position))),
            };
        }
        return { animatingCubies: [], staticCubies: allCubiesData };
    }, [cubeState, currentAnimation]);

    if (!currentAnimation && animationGroupRef.current) {
        animationGroupRef.current.rotation.set(0, 0, 0);
    }
    
    return (
        <>
            {staticCubies.map(cubie => <Cubie {...cubie} onStickerClick={onStickerClick} />)}
            <group ref={animationGroupRef}>
                {animatingCubies.map(cubie => <Cubie {...cubie} onStickerClick={onStickerClick} />)}
            </group>
        </>
    );
}

export default function CubeWrapper(props) {
    return (
        <Canvas camera={{ position: [5, 5, 5], fov: 30 }} style={{ width: '100%', height: '50vh', cursor: 'pointer' }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 15, 5]} intensity={1} />
            <AnimatedCube {...props} />
            <OrbitControls />
        </Canvas>
    );
}
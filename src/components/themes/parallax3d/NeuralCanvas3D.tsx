'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function NeuralCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    camera.position.z = 5;

    const particleCount = 90;
    const maxDistSq = 1.55 * 1.55;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i3] = (Math.random() - 0.5) * 0.008;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.008;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.008;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x00f2ff,
      size: 0.05,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    scene.add(new THREE.Points(geometry, material));

    const maxSegments = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeometry.setAttribute('position', linePosAttr);
    lineGeometry.setDrawRange(0, 0);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f2ff,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });

    scene.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const updateLines = () => {
      let vertexCount = 0;
      let offset = 0;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const ix = positions[i3];
        const iy = positions[i3 + 1];
        const iz = positions[i3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          const j3 = j * 3;
          const dx = ix - positions[j3];
          const dy = iy - positions[j3 + 1];
          const dz = iz - positions[j3 + 2];
          if (dx * dx + dy * dy + dz * dz < maxDistSq) {
            linePositions[offset] = ix;
            linePositions[offset + 1] = iy;
            linePositions[offset + 2] = iz;
            linePositions[offset + 3] = positions[j3];
            linePositions[offset + 4] = positions[j3 + 1];
            linePositions[offset + 5] = positions[j3 + 2];
            offset += 6;
            vertexCount += 2;
          }
        }
      }
      lineGeometry.setDrawRange(0, vertexCount);
      linePosAttr.needsUpdate = true;
    };

    let rafId: number | null = null;
    let disposed = false;

    const animate = () => {
      if (disposed || document.hidden) return;
      rafId = requestAnimationFrame(animate);

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        positions[idx] += velocities[idx];
        positions[idx + 1] += velocities[idx + 1];
        positions[idx + 2] += velocities[idx + 2];

        if (Math.abs(positions[idx]) > 5) velocities[idx] *= -1;
        if (Math.abs(positions[idx + 1]) > 5) velocities[idx + 1] *= -1;
        if (Math.abs(positions[idx + 2]) > 5) velocities[idx + 2] *= -1;
      }
      geometry.attributes.position.needsUpdate = true;
      updateLines();
      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      updateLines();
      renderer.render(scene, camera);
    } else {
      animate();
    }

    const onVisibility = () => {
      if (reducedMotion || disposed) return;
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        animate();
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
}

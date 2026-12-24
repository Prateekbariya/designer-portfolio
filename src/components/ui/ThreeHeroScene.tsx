import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive WebGL Three.js Studio Sculpture
 * - Sculptural glass-like icosahedron core + wireframe geodesic halo
 * - 3 precision beveled orbital rings representing Packaging, Branding & Digital
 * - Floating 3D satellite nodes + Z-depth particle constellation
 * - Scroll-linked camera/rotation choreography + pointer/touch parallax
 */
export const ThreeHeroScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully skip if WebGL is unavailable on a device
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Studio lighting rig
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 4.2, 18);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x6366f1, 3.6, 16);
    accentLight.position.set(4, -5, -2);
    scene.add(accentLight);

    // Root sculpture group (moves & tilts with scroll + pointer)
    const root = new THREE.Group();
    const isDesktop = window.innerWidth >= 1024;
    root.position.set(isDesktop ? 2.15 : 0, isDesktop ? 0.1 : -0.25, 0);
    scene.add(root);

    // 1. Frosted Metallic Glass Core
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      emissive: 0x0b1f4d,
      emissiveIntensity: 0.45,
      roughness: 0.18,
      metalness: 0.72,
      transmission: 0.35,
      thickness: 1.1,
      ior: 1.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // 2. Wireframe Geodesic Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    root.add(cageMesh);

    // 3. Sculptural Orbital Rings
    const ringMat1 = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.16,
      clearcoat: 1,
    });
    const ringMat2 = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.75,
      roughness: 0.2,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
    });
    const ringMat3 = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      metalness: 0.65,
      roughness: 0.24,
      transparent: true,
      opacity: 0.85,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.032, 20, 120), ringMat1);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    root.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.022, 16, 120), ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.35, 0.4);
    root.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.08, 0.014, 12, 120), ringMat3);
    ring3.rotation.set(Math.PI * 0.16, -Math.PI * 0.42, 0.8);
    root.add(ring3);

    // 4. Orbiting Crystal Satellite Capsules (evoking Pharma / Cosmetic / Nutra forms)
    const satGeo = new THREE.CapsuleGeometry(0.11, 0.26, 8, 16);
    const satMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.25,
      roughness: 0.1,
      clearcoat: 1,
      emissive: 0x2563eb,
      emissiveIntensity: 0.28,
    });

    const satellites: Array<{ mesh: THREE.Mesh; radius: number; speed: number; angle: number; tilt: number }> = [
      { mesh: new THREE.Mesh(satGeo, satMat), radius: 2.2, speed: 0.45, angle: 0, tilt: 0.6 },
      { mesh: new THREE.Mesh(satGeo, satMat), radius: 2.68, speed: -0.35, angle: 2.1, tilt: -0.4 },
      { mesh: new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 0), ringMat2), radius: 3.08, speed: 0.28, angle: 4.2, tilt: 0.25 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 20), ringMat3), radius: 2.45, speed: -0.5, angle: 5.1, tilt: -0.75 },
    ];
    satellites.forEach((s) => root.add(s.mesh));

    // 5. Ambient 3D Particle Constellation
    const particleCount = isDesktop ? 420 : 200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // State for pointer parallax & scroll choreography
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const heroH = Math.max(window.innerHeight, 600);
      scrollProgress = Math.min(Math.max(window.scrollY / heroH, 0), 1.6);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const wide = window.innerWidth >= 1024;
      root.position.x = wide ? 2.15 : 0;
      root.scale.setScalar(wide ? 1 : 0.72);
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      pointerX += (targetPointerX - pointerX) * 0.05;
      pointerY += (targetPointerY - pointerY) * 0.05;

      const motionScale = prefersReduced ? 0 : 1;

      // Sculptural rotation + scroll-scrubbed expansion
      coreMesh.rotation.y = t * 0.22 * motionScale + scrollProgress * 2.2;
      coreMesh.rotation.x = t * 0.14 * motionScale + pointerY * 0.35;

      cageMesh.rotation.y = -t * 0.16 * motionScale - scrollProgress * 1.4;
      cageMesh.rotation.z = t * 0.08 * motionScale;

      const ringSpread = 1 + scrollProgress * 0.35;
      ring1.scale.setScalar(ringSpread);
      ring2.scale.setScalar(1 + scrollProgress * 0.5);
      ring3.scale.setScalar(1 + scrollProgress * 0.68);

      ring1.rotation.z = t * 0.18 * motionScale + scrollProgress * 1.2;
      ring2.rotation.x = -Math.PI * 0.28 + t * 0.14 * motionScale + scrollProgress;
      ring3.rotation.y = -Math.PI * 0.42 - t * 0.12 * motionScale;

      // Orbit satellites
      satellites.forEach((s) => {
        const a = s.angle + t * s.speed * motionScale + scrollProgress * 1.8;
        s.mesh.position.set(
          Math.cos(a) * s.radius * ringSpread,
          Math.sin(a * 0.8 + s.tilt) * s.radius * 0.58,
          Math.sin(a) * s.radius * 0.8
        );
        s.mesh.rotation.x += 0.012 * motionScale;
        s.mesh.rotation.y += 0.016 * motionScale;
      });

      // Ambient particle field drift
      particles.rotation.y = t * 0.025 * motionScale + pointerX * 0.08;
      particles.rotation.x = pointerY * 0.06;

      // Scroll-linked camera choreography
      root.rotation.y = pointerX * 0.28;
      root.rotation.x = pointerY * 0.2 + scrollProgress * 0.42;
      root.position.y = (window.innerWidth >= 1024 ? 0.1 : -0.25) - scrollProgress * 0.9;
      camera.position.z = 7.6 - Math.min(scrollProgress, 1) * 1.8;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      satGeo.dispose();
      satMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-95"
    />
  );
};

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import profileImage from '../assets/profile.jpg';

const STATION_Z = [0, -22, -44, -66, -88, -110, -132];

const Scene3D = ({ scrollProgress = 0, activeSection = 0, autoOrbit = true, onCoordsChange }) => {
  const mountRef = useRef(null);
  const stateRef = useRef({
    scrollProgress: 0,
    activeSection: 0,
    autoOrbit: true,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
  });

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
    stateRef.current.activeSection = activeSection;
    stateRef.current.autoOrbit = autoOrbit;
  }, [scrollProgress, activeSection, autoOrbit]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#04060e');
    scene.fog = new THREE.FogExp2('#04060e', 0.022);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 220);
    camera.position.set(0, 1.5, 9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Track disposable resources
    const disposables = [];
    const trackGeo = (g) => { disposables.push(g); return g; };
    const trackMat = (m) => { disposables.push(m); return m; };
    const trackTex = (t) => { disposables.push(t); return t; };

    // Lights
    const ambientLight = new THREE.AmbientLight('#88aaff', 0.7);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight('#00d4ff', 3.5, 50);
    cyanLight.position.set(6, 5, 6);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight('#8b5cf6', 3.0, 50);
    violetLight.position.set(-6, -3, -10);
    scene.add(violetLight);

    const cameraLight = new THREE.PointLight('#00e5ff', 2.2, 35);
    scene.add(cameraLight);

    // 1. Deep Space Starfield & Cyber Particles
    const starCount = 1800;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const c1 = new THREE.Color('#00d4ff');
    const c2 = new THREE.Color('#8b5cf6');
    const c3 = new THREE.Color('#ffffff');

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 90;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 2] = 20 - Math.random() * 160;

      const pick = Math.random();
      const col = pick < 0.45 ? c1 : pick < 0.8 ? c2 : c3;
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
      })
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Infinite Cyber Grid Floor spanning all stations
    const grid = new THREE.GridHelper(160, 80, '#00d4ff', '#132044');
    grid.position.set(0, -4.5, -55);
    grid.material.transparent = true;
    grid.material.opacity = 0.28;
    scene.add(grid);

    // Glowing tunnel rings along the Z-axis
    const tunnelGroup = new THREE.Group();
    const ringGeo = trackGeo(new THREE.TorusGeometry(9.5, 0.03, 12, 80));
    const ringMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#00d4ff',
        transparent: true,
        opacity: 0.16,
      })
    );
    for (let z = 5; z >= -142; z -= 11) {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(0, 0, z);
      tunnelGroup.add(ring);
    }
    scene.add(tunnelGroup);

    // =========================================================
    // STATION 0: HERO (z = 0) - Holographic Core + 3D Profile
    // =========================================================
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0, 0, STATION_Z[0]);

    const coreGeo = trackGeo(new THREE.TorusKnotGeometry(1.45, 0.42, 128, 24));
    const coreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#092b5a',
        emissiveIntensity: 0.8,
        metalness: 0.85,
        roughness: 0.15,
        wireframe: true,
      })
    );
    const heroCore = new THREE.Mesh(coreGeo, coreMat);
    heroCore.position.set(3.2, 0.2, -1);
    heroGroup.add(heroCore);

    const innerIcoGeo = trackGeo(new THREE.IcosahedronGeometry(0.95, 1));
    const innerIcoMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#6366f1',
        emissive: '#312e81',
        metalness: 0.7,
        roughness: 0.2,
      })
    );
    const innerIco = new THREE.Mesh(innerIcoGeo, innerIcoMat);
    innerIco.position.copy(heroCore.position);
    heroGroup.add(innerIco);

    // 3D Profile Frame
    const textureLoader = new THREE.TextureLoader();
    const profileTex = trackTex(
      textureLoader.load(profileImage, (tex) => {
        if (tex.image && tex.image.width && tex.image.height) {
          const aspect = tex.image.width / tex.image.height;
          if (aspect < 1) {
            tex.repeat.set(1, aspect);
            tex.offset.set(0, 1 - aspect - 0.08);
          } else if (aspect > 1) {
            tex.repeat.set(1 / aspect, 1);
            tex.offset.set((1 - 1 / aspect) / 2, 0);
          }
        }
      })
    );
    profileTex.colorSpace = THREE.SRGBColorSpace;

    const photoPlaneGeo = trackGeo(new THREE.CircleGeometry(1.95, 64));
    const photoPlaneMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: profileTex,
        side: THREE.DoubleSide,
      })
    );
    const photoMesh = new THREE.Mesh(photoPlaneGeo, photoPlaneMat);
    photoMesh.position.set(3.2, 0.2, 1.15);
    heroGroup.add(photoMesh);

    const haloGeo = trackGeo(new THREE.TorusGeometry(2.12, 0.05, 16, 64));
    const haloMat = trackMat(
      new THREE.MeshBasicMaterial({ color: '#00d4ff' })
    );
    const photoHalo = new THREE.Mesh(haloGeo, haloMat);
    photoHalo.position.copy(photoMesh.position);
    heroGroup.add(photoHalo);

    scene.add(heroGroup);

    // =========================================================
    // STATION 1: ABOUT / JOURNEY (z = -22) - 3D DNA Helix
    // =========================================================
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(-3.4, 0, STATION_Z[1]);

    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.18, 16, 16));
    const nodeMatA = trackMat(new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#0077aa' }));
    const nodeMatB = trackMat(new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#581c87' }));

    for (let i = 0; i < 18; i++) {
      const t = i * 0.55;
      const y = (i - 8.5) * 0.42;
      const r = 1.6;
      const n1 = new THREE.Mesh(nodeGeo, nodeMatA);
      n1.position.set(Math.cos(t) * r, y, Math.sin(t) * r);
      aboutGroup.add(n1);

      const n2 = new THREE.Mesh(nodeGeo, nodeMatB);
      n2.position.set(Math.cos(t + Math.PI) * r, y, Math.sin(t + Math.PI) * r);
      aboutGroup.add(n2);
    }
    scene.add(aboutGroup);

    // =========================================================
    // STATION 2: SKILLS (z = -44) - 4 Orbiting Skill Polyhedra
    // =========================================================
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(3.2, 0.2, STATION_Z[2]);

    const skillMeshes = [];
    const skillColors = ['#00d4ff', '#6366f1', '#10b981', '#f59e0b'];
    const skillGeos = [
      trackGeo(new THREE.OctahedronGeometry(0.85, 0)),
      trackGeo(new THREE.BoxGeometry(1.15, 1.15, 1.15)),
      trackGeo(new THREE.DodecahedronGeometry(0.85, 0)),
      trackGeo(new THREE.TetrahedronGeometry(0.95, 0)),
    ];

    skillGeos.forEach((geo, idx) => {
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: skillColors[idx],
          emissive: skillColors[idx],
          emissiveIntensity: 0.25,
          metalness: 0.75,
          roughness: 0.2,
          wireframe: idx % 2 === 1,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (idx / 4) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 2.2, Math.sin(angle) * 1.4, Math.sin(angle) * 1.2);
      skillsGroup.add(mesh);
      skillMeshes.push(mesh);
    });
    scene.add(skillsGroup);

    // =========================================================
    // STATION 3: STARTUP LaunchXpax (z = -66) - 3D Rocket/Satellite
    // =========================================================
    const startupGroup = new THREE.Group();
    startupGroup.position.set(-3.2, 0, STATION_Z[3]);

    const rocketBodyGeo = trackGeo(new THREE.ConeGeometry(0.85, 2.8, 6));
    const rocketBodyMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#0c4a6e',
        metalness: 0.85,
        roughness: 0.15,
      })
    );
    const rocket = new THREE.Mesh(rocketBodyGeo, rocketBodyMat);
    rocket.rotation.z = -0.35;
    startupGroup.add(rocket);

    const orbitRingGeo = trackGeo(new THREE.TorusGeometry(2.2, 0.05, 16, 64));
    const orbitRingMat = trackMat(new THREE.MeshBasicMaterial({ color: '#a855f7' }));
    const orbitRing1 = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing1.rotation.x = Math.PI / 3;
    startupGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(orbitRingGeo, haloMat);
    orbitRing2.rotation.y = Math.PI / 3;
    startupGroup.add(orbitRing2);

    scene.add(startupGroup);

    // =========================================================
    // STATION 4: PROJECTS (z = -88) - 3 Floating 3D Monoliths
    // =========================================================
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(3.2, 0, STATION_Z[4]);

    const monolithGeo = trackGeo(new THREE.BoxGeometry(1.15, 1.9, 0.18));
    const monoliths = [];
    for (let i = 0; i < 3; i++) {
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: i === 0 ? '#00d4ff' : i === 1 ? '#8b5cf6' : '#38bdf8',
          emissive: '#0f172a',
          metalness: 0.9,
          roughness: 0.1,
        })
      );
      const m = new THREE.Mesh(monolithGeo, mat);
      m.position.set((i - 1) * 1.6, Math.sin(i) * 0.4, -Math.abs(i - 1) * 0.8);
      projectsGroup.add(m);
      monoliths.push(m);
    }
    scene.add(projectsGroup);

    // =========================================================
    // STATION 5: CONTACT (z = -110) - 3D Transmission Globe
    // =========================================================
    const contactGroup = new THREE.Group();
    contactGroup.position.set(-3.0, 0, STATION_Z[5]);

    const globeGeo = trackGeo(new THREE.SphereGeometry(1.6, 28, 28));
    const globeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#0284c7',
        emissiveIntensity: 0.4,
        wireframe: true,
      })
    );
    const globe = new THREE.Mesh(globeGeo, globeMat);
    contactGroup.add(globe);

    const pulseRingGeo = trackGeo(new THREE.TorusGeometry(2.3, 0.035, 12, 64));
    const pulseRing = new THREE.Mesh(pulseRingGeo, haloMat);
    pulseRing.rotation.x = Math.PI / 2.4;
    contactGroup.add(pulseRing);

    scene.add(contactGroup);

    // =========================================================
    // STATION 6: ACHIEVEMENTS (z = -132) - 3D Trophy Star Core
    // =========================================================
    const achieveGroup = new THREE.Group();
    achieveGroup.position.set(0, 0.4, STATION_Z[6]);

    const achieveCoreGeo = trackGeo(new THREE.OctahedronGeometry(1.35, 0));
    const achieveCoreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#78350f',
        emissiveIntensity: 0.5,
        metalness: 0.9,
        roughness: 0.15,
      })
    );
    const achieveCore = new THREE.Mesh(achieveCoreGeo, achieveCoreMat);
    achieveGroup.add(achieveCore);

    const achieveRingGeo = trackGeo(new THREE.TorusGeometry(2.5, 0.04, 16, 72));
    const achieveRingMat = trackMat(new THREE.MeshBasicMaterial({ color: '#00d4ff' }));
    const achieveRing = new THREE.Mesh(achieveRingGeo, achieveRingMat);
    achieveRing.rotation.x = Math.PI / 2.6;
    achieveGroup.add(achieveRing);

    scene.add(achieveGroup);

    // Mouse Parallax Listener
    const handleMouseMove = (e) => {
      stateRef.current.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      stateRef.current.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Listener
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let lastCoordUpdate = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      // Smooth mouse interpolation
      s.mouseX += (s.targetMouseX - s.mouseX) * 0.05;
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.05;

      // Compute camera Z along the 6 stations based on scrollProgress (0..1)
      const totalDepth = STATION_Z[0] - STATION_Z[STATION_Z.length - 1]; // 110
      const targetZ = 9 - s.scrollProgress * totalDepth;

      const orbitX = s.autoOrbit ? Math.sin(elapsed * 0.35) * 0.65 : 0;
      const orbitY = s.autoOrbit ? Math.cos(elapsed * 0.25) * 0.35 : 0;

      camera.position.x += (s.mouseX * 1.4 + orbitX - camera.position.x) * 0.06;
      camera.position.y += (-s.mouseY * 0.9 + 0.6 + orbitY - camera.position.y) * 0.06;
      camera.position.z += (targetZ - camera.position.z) * 0.08;

      camera.lookAt(s.mouseX * 0.6, -s.mouseY * 0.4, camera.position.z - 12);
      cameraLight.position.copy(camera.position);

      // Animate Station 0: Hero
      heroCore.rotation.x = elapsed * 0.35;
      heroCore.rotation.y = elapsed * 0.45;
      innerIco.rotation.x = -elapsed * 0.5;
      innerIco.rotation.y = elapsed * 0.4;
      photoMesh.position.y = 0.2 + Math.sin(elapsed * 1.6) * 0.14;
      photoMesh.rotation.y = s.mouseX * 0.25;
      photoHalo.position.y = photoMesh.position.y;
      photoHalo.rotation.y = photoMesh.rotation.y;
      photoHalo.rotation.z = elapsed * 0.6;

      // Animate Station 1: About DNA
      aboutGroup.rotation.y = elapsed * 0.45;

      // Animate Station 2: Skills
      skillsGroup.rotation.y = elapsed * 0.3;
      skillMeshes.forEach((m, idx) => {
        m.rotation.x = elapsed * (0.5 + idx * 0.15);
        m.rotation.y = elapsed * (0.6 + idx * 0.1);
      });

      // Animate Station 3: Startup
      rocket.position.y = Math.sin(elapsed * 1.8) * 0.35;
      rocket.rotation.y = elapsed * 0.8;
      orbitRing1.rotation.z = elapsed * 0.5;
      orbitRing2.rotation.x = elapsed * 0.6;

      // Animate Station 4: Projects
      monoliths.forEach((m, idx) => {
        m.rotation.y = Math.sin(elapsed * 0.8 + idx) * 0.35;
        m.position.y = Math.sin(elapsed * 1.4 + idx * 1.2) * 0.25;
      });

      // Animate Station 5: Contact
      globe.rotation.y = elapsed * 0.35;
      globe.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
      pulseRing.rotation.z = elapsed * 0.7;

      // Animate Station 6: Achievements
      achieveCore.rotation.y = elapsed * 0.6;
      achieveCore.rotation.x = Math.sin(elapsed * 0.5) * 0.25;
      achieveRing.rotation.z = -elapsed * 0.5;

      // Starfield drift
      stars.rotation.z = elapsed * 0.015;

      renderer.render(scene, camera);

      if (onCoordsChange && elapsed - lastCoordUpdate > 0.12) {
        lastCoordUpdate = elapsed;
        onCoordsChange({
          x: camera.position.x.toFixed(1),
          y: camera.position.y.toFixed(1),
          z: camera.position.z.toFixed(1),
        });
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => {
        if (d && typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onCoordsChange]);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
};

export default Scene3D;

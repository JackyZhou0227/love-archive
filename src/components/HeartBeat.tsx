import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface HeartBeatProps {
  size?: number;
  className?: string;
}

export default function HeartBeat({ size = 100, className = '' }: HeartBeatProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 创建场景
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 创建相机
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 2;

    // 创建渲染器
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(size, size);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const group = new THREE.Group();
    scene.add(group);

    // 创建爱心形状的粒子
    const positions: number[] = [];
    const colors: number[] = [];
    const geometry = new THREE.BufferGeometry();

    const material = new THREE.PointsMaterial({
      vertexColors: true,
      size: 0.012,
      transparent: true,
    });

    const particles = new THREE.Points(geometry, material);
    group.add(particles);

    const palette = [
      new THREE.Color('#ffd4ee'),
      new THREE.Color('#ff77fc'),
      new THREE.Color('#ff77ae'),
      new THREE.Color('#ff1775'),
    ];

    // 生成爱心形状的粒子点
    const particleCount = 3000;
    const spikes: Array<{ pos: THREE.Vector3; color: THREE.Color; scale: number }> = [];

    for (let i = 0; i < particleCount; i++) {
      const t = (i / particleCount) * Math.PI * 2;
      const u = Math.random() * Math.PI * 2;

      // 爱心参数方程
      const x = 0.16 * Math.pow(Math.sin(t), 3);
      const y = 0.13 * Math.cos(t) - 0.05 * Math.cos(2 * t) - 0.02 * Math.cos(3 * t) - 0.01 * Math.cos(4 * t);
      const z = (Math.random() - 0.5) * 0.15;

      const pos = new THREE.Vector3(x, y - 0.15, z);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const scale = 0.8 + Math.random() * 0.4;

      spikes.push({ pos, color, scale });
    }

    // 心跳动画
    const beat = { a: 0 };
    gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
      .to(beat, { a: 0.5, duration: 0.6, ease: 'power2.in' })
      .to(beat, { a: 0.0, duration: 0.6, ease: 'power3.out' });

    // 渲染循环
    const render = () => {
      positions.length = 0;
      colors.length = 0;

      spikes.forEach((spike) => {
        const scale = spike.scale * (1 + beat.a * 0.3);
        const p = spike.pos.clone().multiplyScalar(scale);

        positions.push(p.x, p.y, p.z);
        colors.push(spike.color.r, spike.color.g, spike.color.b);
      });

      geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(positions), 3)
      );
      geometry.setAttribute(
        'color',
        new THREE.BufferAttribute(new Float32Array(colors), 3)
      );

      group.rotation.y += 0.002;
      renderer.render(scene, camera);
      animationIdRef.current = requestAnimationFrame(render);
    };

    render();

    // 清理函数
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
      geometry.dispose();
      material.dispose();
    };
  }, [size]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

import React, { useEffect, useRef } from 'react';

// 0x00 Studios restyle:
// Particles render in silver (#C0C0C0) with gold (#D4A757) highlights
// when cursor approaches core — matching the Monolith & Light palette.

export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollRef = useRef({ y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const numParticles = width < 768 ? 4000 : 9000;
    const baseRadius = width < 768 ? 200 : 350;
    const coreParticles = [];

    let time = 0;
    let dangerLevel = 0;
    let targetSpasm = 0;
    let currentSpasm = 0;
    let lastSpasmTime = Date.now();
    let nextSpasmDelay = Math.random() * 6000 + 2000;

    scrollRef.current.y = window.scrollY;

    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angleIncrement = Math.PI * 2 * goldenRatio;

    class Node {
      constructor(i, n) {
        this.index = i;
        const t = i / n;
        let val = Math.max(-1, Math.min(1, 1 - 2 * t));
        const inclination = Math.acos(val);
        const azimuth = angleIncrement * i;
        this.baseX = Math.sin(inclination) * Math.cos(azimuth);
        this.baseY = Math.sin(inclination) * Math.sin(azimuth);
        this.baseZ = Math.cos(inclination);
      }

      update(time, scrollY, cx, cy, mouse, globalDanger, currentSpasm) {
        const rotY = time * 0.05;
        const rotX = time * 0.03;

        let x1 = this.baseX * Math.cos(rotY) - this.baseZ * Math.sin(rotY);
        let z1 = this.baseZ * Math.cos(rotY) + this.baseX * Math.sin(rotY);
        let y2 = this.baseY * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = z1 * Math.cos(rotX) + this.baseY * Math.sin(rotX);
        let x2 = x1;

        let px = x2 * baseRadius;
        let py = y2 * baseRadius;
        let screenX = cx + px;
        let screenY = cy + py - scrollY * 0.3;

        let dist2D = Math.sqrt(Math.pow(screenX - mouse.x, 2) + Math.pow(screenY - mouse.y, 2));
        let localDanger = 0;
        if (mouse.active && dist2D < 200) {
          localDanger = Math.pow(1 - dist2D / 200, 1.5);
        }

        let totalAggression = Math.min(1, globalDanger + localDanger + currentSpasm);

        let idleNoise = Math.sin(x2 * 3.0 + time * 0.8) * Math.cos(y2 * 3.0 + time * 0.5) * Math.sin(z2 * 3.0 - time * 0.6) * 35;
        let f1 = 12.0, f2 = 18.0;
        let fastTime = time * 6.0;
        let val1 = Math.sin(x2 * f1 + fastTime) * Math.cos(y2 * f1 - fastTime * 1.2) * Math.sin(z2 * f1);
        let val2 = Math.sin(x2 * f2 - fastTime * 0.8) * Math.cos(z2 * f2 + fastTime * 1.5);
        let spike1 = Math.pow(Math.abs(val1), 3) * 450;
        let spike2 = Math.pow(Math.abs(val2), 4) * 250;
        let dangerNoise = spike1 - spike2;
        let breathing = Math.sin(time * 2 + this.baseY * 3) * 10;
        let contraction = -40 * currentSpasm;
        let bunchX = Math.sin(this.baseY * 5.0 + time * 10.0) * 0.2 * currentSpasm;
        let bunchY = Math.cos(this.baseX * 5.0 - time * 10.0) * 0.2 * currentSpasm;

        x2 += bunchX;
        y2 += bunchY;

        let r = baseRadius + breathing + contraction + (idleNoise * (1 - totalAggression)) + (dangerNoise * totalAggression);

        this.x3d = x2 * r;
        this.y3d = y2 * r;
        this.z3d = z2 * r;
        this.projX = cx + this.x3d;
        this.projY = cy + this.y3d - scrollY * 0.3;
        this.scale = (this.z3d + baseRadius * 2.5) / (baseRadius * 3.5);
        if (this.scale < 0.1) this.scale = 0.1;

        // Store danger for coloring
        this.danger = totalAggression;
      }

      draw(ctx) {
        const alpha = Math.min(1, Math.max(0.08, this.scale * 0.85));
        const size = Math.max(0.4, this.scale * 1.2);

        // Silver base → Gold at high danger (matching 0x00 palette)
        if (this.danger > 0.05) {
          const t = Math.min(1, this.danger * 1.5);
          // Interpolate silver (192,192,192) → gold (212,167,87)
          const r = Math.round(192 + (212 - 192) * t);
          const g = Math.round(192 + (167 - 192) * t);
          const b = Math.round(192 + (87  - 192) * t);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        } else {
          // Silver/platinum base
          ctx.fillStyle = `rgba(192, 192, 192, ${alpha})`;
        }

        ctx.fillRect(this.projX, this.projY, size, size);
      }
    }

    for (let i = 0; i < numParticles; i++) {
      coreParticles.push(new Node(i, numParticles));
    }

    let animationFrameId;

    const animate = () => {
      time += 0.015;

      // Obsidian black background
      ctx.fillStyle = '#010101';
      ctx.fillRect(0, 0, width, height);

      const currentScrollY = scrollRef.current.y;
      const cx = width / 2;
      const cy = height / 2;

      const now = Date.now();
      if (now - lastSpasmTime > nextSpasmDelay) {
        targetSpasm = 1.0;
        lastSpasmTime = now;
        nextSpasmDelay = Math.random() * 12000 + 8000;
        setTimeout(() => { targetSpasm = 0; }, Math.random() * 200 + 100);
      }
      currentSpasm += (targetSpasm - currentSpasm) * 0.1;

      const parallaxCy = cy - currentScrollY * 0.3;
      let distToCenter = Math.sqrt(
        Math.pow(mouseRef.current.x - cx, 2) + Math.pow(mouseRef.current.y - parallaxCy, 2)
      );
      let targetDanger = mouseRef.current.active && distToCenter < baseRadius * 0.4 ? 1 : 0;
      dangerLevel += (targetDanger - dangerLevel) * 0.15;

      coreParticles.forEach((p) =>
        p.update(time, currentScrollY, cx, cy, mouseRef.current, dangerLevel, currentSpasm)
      );
      coreParticles.sort((a, b) => a.z3d - b.z3d);
      coreParticles.forEach((p) => p.draw(ctx));

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    let leaveTimeout;
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
      clearTimeout(leaveTimeout);
      leaveTimeout = setTimeout(() => { mouseRef.current.active = false; }, 2000);
    };
    const handleScroll = () => { scrollRef.current.y = window.scrollY; };
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mouseout', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mouseout', handleMouseLeave);
      clearTimeout(leaveTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}

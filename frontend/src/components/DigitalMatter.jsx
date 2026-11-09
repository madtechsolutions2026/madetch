import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// One instanced draw call: physical matter becomes a digital surface and the M.
export default function DigitalMatter({
  className = "",
  style = {},
  paused = false,
}) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = host.current;
    let renderer,
      geometry,
      material,
      observer,
      resize,
      raf = 0,
      disposed = false;
    let active = true,
      elapsed = 0,
      previous = 0;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = preference.matches || paused;
    const pointer = new THREE.Vector2(),
      smoothPointer = new THREE.Vector2();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 60);
    camera.position.set(0, 0.25, 9.8);
    const group = new THREE.Group();
    scene.add(group, new THREE.HemisphereLight(0xf6fbff, 0x7083a7, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 4);
    key.position.set(-4, 6, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7caaff, 3);
    rim.position.set(5, 1, -3);
    scene.add(rim);
    const pixels = [];
    for (let y = 0; y < 19; y++)
      for (let x = 0; x < 19; x++) {
        const stem = x < 3 || x > 15;
        const diagonal =
          y > 7 && Math.abs(y - (18 - Math.min(x, 18 - x) * 1.1)) < 1.8;
        if (stem || diagonal)
          for (let z = 0; z < 2; z++)
            pixels.push(
              new THREE.Vector3(
                (x - 9) * 0.235,
                (y - 9) * 0.235,
                (z - 0.5) * 0.235,
              ),
            );
      }
    const count = pixels.length,
      side = Math.ceil(Math.cbrt(count));
    const block = pixels.map(
      (_, i) =>
        new THREE.Vector3(
          ((i % side) - (side - 1) / 2) * 0.29,
          ((Math.floor(i / side) % side) - (side - 1) / 2) * 0.29,
          (Math.floor(i / side / side) - (side - 1) / 2) * 0.29,
        ),
    );
    const columns = 25,
      rows = Math.ceil(count / columns);
    const plane = pixels.map(
      (_, i) =>
        new THREE.Vector3(
          ((i % columns) - 12) * 0.22,
          (Math.floor(i / columns) - (rows - 1) / 2) * 0.22,
          0,
        ),
    );
    let mesh;
    const dummy = new THREE.Object3D();
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    function draw() {
      if (!renderer || !mesh || disposed) return;
      // RAF's frame timestamp can precede performance.now() on the first tick.
      // Never let a tiny negative delta produce a negative shape-array index.
      const time = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
      const phase = reduced ? 0 : Math.floor(time / 8) % 3;
      const local = reduced ? 0 : (time % 8) / 8;
      const shapes = [pixels, block, plane],
        from = shapes[phase],
        to = shapes[(phase + 1) % 3];
      smoothPointer.lerp(pointer, 0.035);
      for (let i = 0; i < count; i++) {
        const delay = (((i * 37) % count) / count) * 0.09;
        const amount = reduced
          ? 0
          : THREE.MathUtils.smoothstep(local, 0.38 + delay, 0.89 + delay);
        dummy.position.copy(from[i]).lerp(to[i], amount);
        if (!reduced)
          dummy.position.z += Math.sin(elapsed * 0.7 + i * 0.09) * 0.035;
        const twist = reduced
          ? 0
          : Math.sin(amount * Math.PI) * Math.sin(i * 0.4) * 0.7;
        dummy.rotation.set(twist, twist * 0.6, twist * 0.3);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      group.rotation.set(
        -0.1 + smoothPointer.y * 0.08,
        0.22 +
          smoothPointer.x * 0.15 +
          (reduced ? 0 : Math.sin(elapsed * 0.18) * 0.13),
        -0.035,
      );
      group.position.y = reduced ? 0 : Math.sin(elapsed * 0.6) * 0.075;
      renderer.render(scene, camera);
    }
    function frame(time) {
      raf = 0;
      if (!active || document.hidden || reduced || disposed) return;
      const delta =
        Number.isFinite(time) && Number.isFinite(previous)
          ? Math.max(0, Math.min((time - previous) / 1000, 0.05))
          : 0;
      elapsed = Math.max(0, (Number.isFinite(elapsed) ? elapsed : 0) + delta);
      previous = Number.isFinite(time) ? time : performance.now();
      draw();
      raf = requestAnimationFrame(frame);
    }
    const start = () => {
      if (active && !document.hidden && !reduced && !disposed && !raf) {
        previous = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      pointer.set(
        (e.clientX - r.left) / r.width - 0.5,
        (e.clientY - r.top) / r.height - 0.5,
      );
    };
    const leave = () => pointer.set(0, 0);
    const visibility = () => {
      document.hidden ? stop() : start();
    };
    const preferenceChange = (e) => {
      reduced = e.matches || paused;
      stop();
      pointer.set(0, 0);
      if (reduced) {
        smoothPointer.set(0, 0);
        draw();
      } else start();
    };
    const lost = (e) => {
      e.preventDefault();
      stop();
      renderer.domElement.style.display = "none";
      setReady(false);
    };
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      Object.assign(renderer.domElement.style, {
        width: "100%",
        height: "100%",
        display: "block",
        position: "absolute",
        inset: 0,
      });
      renderer.domElement.setAttribute("aria-hidden", "true");
      geometry = new THREE.BoxGeometry(0.185, 0.185, 0.185);
      material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.26,
        metalness: 0.42,
      });
      mesh = new THREE.InstancedMesh(geometry, material, count);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < count; i++)
        mesh.setColorAt(
          i,
          new THREE.Color(
            i % 6 === 0 ? "#d4e1ee" : i % 3 === 0 ? "#0068d9" : "#1689f4",
          ),
        );
      group.add(mesh);
      el.appendChild(renderer.domElement);
      const fit = () => {
        if (disposed || !renderer) return;
        const { width, height } = el.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = camera.aspect < 0.9 ? 14.7 : 9.8;
        camera.updateProjectionMatrix();
        draw();
      };
      resize = new ResizeObserver(fit);
      resize.observe(el);
      fit();
      observer = new IntersectionObserver(
        (entries) => {
          active = entries[0].isIntersecting;
          active ? start() : stop();
        },
        { threshold: 0.05 },
      );
      observer.observe(el);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      renderer.domElement.addEventListener("webglcontextlost", lost);
      document.addEventListener("visibilitychange", visibility);
      preference.addEventListener("change", preferenceChange);
      setReady(true);
      start();
    } catch {
      if (renderer) renderer.domElement.style.display = "none";
      setReady(false);
    }
    return () => {
      disposed = true;
      stop();
      observer?.disconnect();
      resize?.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      preference.removeEventListener("change", preferenceChange);
      renderer?.domElement.removeEventListener("webglcontextlost", lost);
      geometry?.dispose();
      material?.dispose();
      mesh?.dispose();
      renderer?.dispose();
      renderer?.forceContextLoss();
      renderer?.domElement.remove();
    };
  }, [paused]);
  return (
    <div
      ref={host}
      className={`digital-matter ${className}`}
      role="img"
      aria-label="Blue digital building blocks transform into a grid and the letter M"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 360,
        ...style,
      }}
    >
      {!ready && (
        <img
          src="/images/fresh-matter.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      )}
    </div>
  );
}

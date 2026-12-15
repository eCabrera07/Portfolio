import { useEffect, useRef } from "react";

export function Orb() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      time = 0;
    const orientation = new DOMMatrix().rotate(0, 0, -27).rotate(-19, 0, 0);
    let pointer: number | null = null;
    let x = 0,
      y = 0,
      vx = 0,
      vy = 0,
      movedAt = 0;
    // Apply each rotation in screen space so the front follows the pointer.
    function rotate(dx: number, dy: number) {
      const angle = Math.hypot(dx, dy);
      if (angle) orientation.preMultiplySelf(new DOMMatrix().rotateAxisAngle(-dy, dx, 0, angle));
    }
    function grab(e: PointerEvent) {
      if (pointer !== null || e.button !== 0) return;
      pointer = e.pointerId;
      canvas.setPointerCapture(pointer);
      x = e.clientX;
      y = e.clientY;
      vx = vy = 0;
      movedAt = e.timeStamp;
    }
    function release(e: PointerEvent) {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (e.timeStamp - movedAt > 80 || e.type !== "pointerup") vx = vy = 0;
      if (reduced.matches || !visible) vx = vy = 0;
    }
    let visible = false;
    function draw(now: number) {
      if (!reduced.matches && visible) frame = requestAnimationFrame(draw);

      if (now && now - last < 32 && pointer === null && !vx && !vy) return;
      const dt = Math.max(0, Math.min(50, now - last)) / 1000;
      last = now;
      if (reduced.matches || !visible) vx = vy = 0;
      else if (pointer === null) {
        time += dt * 0.45;
        if (vx || vy) {
          rotate(vx * dt, vy * dt);
          const damping = Math.exp(-5 * dt);
          vx *= damping;
          vy *= damping;
          if (Math.hypot(vx, vy) < 1) vx = vy = 0;
        }
      }
      const c = ctx!;
      const { m11, m21, m31, m12, m22, m32 } = orientation;
      function project(x: number, y: number, z: number) {
        c.lineTo(m11 * x + m21 * y + m31 * z, m12 * x + m22 * y + m32 * z);
      }
      c.setTransform(
        canvas.width / 600,
        0,
        0,
        canvas.width / 600,
        canvas.width / 2,
        canvas.width / 2,
      );
      c.clearRect(-300, -300, 600, 600);

      const ink = c.createLinearGradient(-180, -160, 160, 175);
      ink.addColorStop(0, "#da94ff");
      ink.addColorStop(0.38, "#8965ff");
      ink.addColorStop(0.65, "#658bff");
      ink.addColorStop(1, "#63efff");
      c.strokeStyle = ink;
      c.globalCompositeOperation = "lighter";
      // Project rippling latitude lines, with brighter strands on the near side.
      for (let i = -64; i <= 64; i++) {
        const lat = (i * Math.PI) / 130;
        const r = 196 * Math.cos(lat);
        c.beginPath();
        for (let j = 0; j <= 180; j++) {
          const a = (j * Math.PI) / 90;
          const wave =
            Math.sin(3 * a + time + lat * 4) * 0.095 + Math.cos(2 * a - time + lat * 6) * 0.055;
          const radius = r * (1 + wave);
          const x = radius * Math.cos(a);
          const y = 183 * Math.sin(lat) + radius * wave;
          project(x, y, radius * Math.sin(a));
        }
        c.globalAlpha = 0.49 + 0.24 * Math.cos(i * 0.22 + time);
        c.lineWidth = 0.95;
        c.stroke();
      }
      for (const direction of [-1, 1]) {
        const a = time * 0.45 * direction + direction * 1.4;
        const inclination = direction * 0.2;
        const sin = Math.sin(inclination),
          cos = Math.cos(inclination);
        c.beginPath();
        for (let j = 0; j <= 180; j++) {
          const t = (j * Math.PI) / 90;
          project(278 * Math.cos(t), 278 * sin * Math.sin(t), 278 * cos * Math.sin(t));
        }
        c.globalAlpha = 0.38;
        c.stroke();
        c.globalAlpha = 1;
        c.fillStyle = "#e1faff";
        c.shadowColor = "#88ccff";
        c.shadowBlur = 14;
        c.beginPath();
        const x = 278 * Math.cos(a),
          y = 278 * sin * Math.sin(a),
          z = 278 * cos * Math.sin(a);
        c.arc(m11 * x + m21 * y + m31 * z, m12 * x + m22 * y + m32 * z, 3.6, 0, Math.PI * 2);
        c.fill();
        c.shadowBlur = 0;
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      draw(0);
    }
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.height = Math.min(1440, canvas.clientWidth * devicePixelRatio);
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const scale = 180 / Math.max(1, canvas.clientWidth);
      const dx = (e.clientX - x) * scale,
        dy = (e.clientY - y) * scale;
      rotate(dx, dy);
      const speed = 1000 / Math.max(8, e.timeStamp - movedAt);
      vx = Math.max(-420, Math.min(420, dx * speed));
      vy = Math.max(-420, Math.min(420, dy * speed));
      x = e.clientX;
      y = e.clientY;
      movedAt = e.timeStamp;
      if (reduced.matches) restart();
    };
    resize.observe(canvas);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", grab);
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("lostpointercapture", release);
    canvas.addEventListener("pointermove", move);
    reduced.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointerdown", grab);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", release);
      canvas.removeEventListener("lostpointercapture", release);
      canvas.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", restart);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="orb" />;
}

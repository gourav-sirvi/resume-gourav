"use client";

import { useEffect, useRef, useState } from "react";

// Types for mathematical 3D rendering
interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
}

// Generate wireframe models mathematically
const createChipModel = (): { vertices: Point3D[]; edges: Edge[] } => {
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];

  // Main plate (cube)
  const size = 30;
  vertices.push({ x: -size, y: -size, z: -5 });
  vertices.push({ x: size, y: -size, z: -5 });
  vertices.push({ x: size, y: size, z: -5 });
  vertices.push({ x: -size, y: size, z: -5 });
  vertices.push({ x: -size, y: -size, z: 5 });
  vertices.push({ x: size, y: -size, z: 5 });
  vertices.push({ x: size, y: size, z: 5 });
  vertices.push({ x: -size, y: size, z: 5 });

  // Connect cube edges
  const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  cubeEdges.forEach(([a, b]) => edges.push({ a, b }));

  // Add pins/lines extending from the chip edges
  let idx = 8;
  for (let i = -2; i <= 2; i++) {
    const offset = i * 12;
    // Left pins
    vertices.push({ x: -size - 12, y: offset, z: 0 });
    edges.push({ a: 3, b: idx }); // connecting to plate edge roughly (simplified)
    idx++;
    // Right pins
    vertices.push({ x: size + 12, y: offset, z: 0 });
    idx++;
  }

  return { vertices, edges };
};

const createLaptopModel = (): { vertices: Point3D[]; edges: Edge[] } => {
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];

  // Keyboard base
  vertices.push({ x: -45, y: 15, z: -25 });
  vertices.push({ x: 45, y: 15, z: -25 });
  vertices.push({ x: 35, y: 15, z: 25 });
  vertices.push({ x: -35, y: 15, z: 25 });
  
  // Connect base
  edges.push({ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 });

  // Screen (attached at base back: vertices 0 and 1)
  vertices.push({ x: -45, y: -45, z: -25 }); // Screen top left
  vertices.push({ x: 45, y: -45, z: -25 });  // Screen top right

  // Connect screen edges
  edges.push({ a: 0, b: 4 }, { a: 1, b: 5 }, { a: 4, b: 5 });

  return { vertices, edges };
};

const createPhoneModel = (): { vertices: Point3D[]; edges: Edge[] } => {
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];

  const w = 22, h = 45, d = 4;
  // Corners
  vertices.push({ x: -w, y: -h, z: -d });
  vertices.push({ x: w, y: -h, z: -d });
  vertices.push({ x: w, y: h, z: -d });
  vertices.push({ x: -w, y: h, z: -d });
  vertices.push({ x: -w, y: -h, z: d });
  vertices.push({ x: w, y: -h, z: d });
  vertices.push({ x: w, y: h, z: d });
  vertices.push({ x: -w, y: h, z: d });

  const boxEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  boxEdges.forEach(([a, b]) => edges.push({ a, b }));

  // Inside screen boundary
  vertices.push({ x: -w + 3, y: -h + 5, z: d });
  vertices.push({ x: w - 3, y: -h + 5, z: d });
  vertices.push({ x: w - 3, y: h - 5, z: d });
  vertices.push({ x: -w + 3, y: h - 5, z: d });
  edges.push({ a: 8, b: 9 }, { a: 9, b: 10 }, { a: 10, b: 11 }, { a: 11, b: 8 });

  return { vertices, edges };
};

const createMicrophoneModel = (): { vertices: Point3D[]; edges: Edge[] } => {
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];

  // Top mesh head sphere
  const steps = 6;
  const rad = 25;
  for (let i = 0; i <= steps; i++) {
    const lat = (Math.PI * i) / steps;
    const y = rad * Math.cos(lat) - 15;
    const sinLat = Math.sin(lat);

    for (let j = 0; j < steps; j++) {
      const lon = (2 * Math.PI * j) / steps;
      const x = rad * sinLat * Math.cos(lon);
      const z = rad * sinLat * Math.sin(lon);
      vertices.push({ x, y, z });
    }
  }

  // Draw latitude/longitude grid connections
  for (let i = 0; i <= steps; i++) {
    const baseIdx = i * steps;
    for (let j = 0; j < steps; j++) {
      const nextIdx = baseIdx + ((j + 1) % steps);
      edges.push({ a: baseIdx + j, b: nextIdx });

      if (i < steps) {
        edges.push({ a: baseIdx + j, b: baseIdx + j + steps });
      }
    }
  }

  // Handle (cylinder below head)
  const offset = vertices.length;
  vertices.push({ x: -10, y: 10, z: -10 });
  vertices.push({ x: 10, y: 10, z: -10 });
  vertices.push({ x: 10, y: 10, z: 10 });
  vertices.push({ x: -10, y: 10, z: 10 });
  
  vertices.push({ x: -8, y: 55, z: -8 });
  vertices.push({ x: 8, y: 55, z: -8 });
  vertices.push({ x: 8, y: 55, z: 8 });
  vertices.push({ x: -8, y: 55, z: 8 });

  edges.push(
    { a: offset, b: offset + 1 }, { a: offset + 1, b: offset + 2 }, { a: offset + 2, b: offset + 3 }, { a: offset + 3, b: offset },
    { a: offset + 4, b: offset + 5 }, { a: offset + 5, b: offset + 6 }, { a: offset + 6, b: offset + 7 }, { a: offset + 7, b: offset + 4 },
    { a: offset, b: offset + 4 }, { a: offset + 1, b: offset + 5 }, { a: offset + 2, b: offset + 6 }, { a: offset + 3, b: offset + 7 }
  );

  return { vertices, edges };
};

const createBrainModel = (): { vertices: Point3D[]; edges: Edge[] } => {
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];

  // Generate lobes using simple ellipsoid shells
  const lobes = 24;
  for (let i = 0; i < lobes; i++) {
    const t = (i * Math.PI) / lobes;
    const y = 30 * Math.cos(t);
    const r = 26 * Math.sin(t) + 4 * Math.sin(t * 8); // Add creases/waves!

    // Left hemisphere
    vertices.push({ x: -r - 2, y, z: 10 * Math.sin(t * 3) });
    // Right hemisphere
    vertices.push({ x: r + 2, y, z: 10 * Math.sin(t * 3) });
  }

  // Connect lobes
  for (let i = 0; i < lobes - 1; i++) {
    edges.push({ a: i * 2, b: (i + 1) * 2 });
    edges.push({ a: i * 2 + 1, b: (i + 1) * 2 + 1 });
  }

  return { vertices, edges };
};

/* ==============================================
   SCROLL-DRIVEN 3D WIREFRAME OBJECT RENDERER
   ============================================== */
interface FloatingObjectProps {
  type: "laptop" | "phone" | "microphone" | "chip" | "brain";
  className?: string;
}

export function Scroll3DObject({ type, className = "" }: FloatingObjectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollYRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    scrollYRef.current = window.scrollY;
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = 160);
    const height = (canvas.height = 160);
    let animationFrameId: number;

    // Load designated model structure
    let model: { vertices: Point3D[]; edges: Edge[] };
    let color = "rgba(6, 182, 212, 0.4)"; // Cyan default

    switch (type) {
      case "chip":
        model = createChipModel();
        color = "rgba(168, 85, 247, 0.45)"; // Purple
        break;
      case "laptop":
        model = createLaptopModel();
        color = "rgba(6, 182, 212, 0.45)"; // Cyan
        break;
      case "phone":
        model = createPhoneModel();
        color = "rgba(236, 72, 153, 0.45)"; // Pink
        break;
      case "microphone":
        model = createMicrophoneModel();
        color = "rgba(52, 211, 153, 0.45)"; // Emerald
        break;
      case "brain":
        model = createBrainModel();
        color = "rgba(129, 140, 248, 0.45)"; // Indigo
        break;
    }

    const focalLength = 150;

    // Animation variables
    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Rotate based on scroll delta
      const sY = scrollYRef.current;
      angleY = sY * 0.003;
      angleX = sY * 0.0015;
      angleZ = sY * 0.0008;

      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ), sinZ = Math.sin(angleZ);

      // Projects coordinates
      const projected = model.vertices.map((v) => {
        // Rotate Z (yaw)
        let x = v.x * cosZ - v.y * sinZ;
        let y = v.y * cosZ + v.x * sinZ;
        let z = v.z;

        // Rotate Y (pitch)
        const x2 = x * cosY - z * sinY;
        const z2 = z * cosY + x * sinY;
        x = x2;
        z = z2;

        // Rotate X (roll)
        const y3 = y * cosX - z * sinX;
        const z3 = z * cosX + y * sinX;
        y = y3;
        z = z3;

        // Perspective Projection
        const scale = focalLength / (focalLength + z);
        return {
          x: x * scale + width / 2,
          y: y * scale + height / 2,
        };
      });

      // Draw Edges
      const isLight = document.body.classList.contains("light-mode");
      let activeColor = color;
      if (isLight) {
        switch (type) {
          case "chip": activeColor = "rgba(124, 58, 237, 0.6)"; break;
          case "laptop": activeColor = "rgba(79, 70, 229, 0.6)"; break;
          case "phone": activeColor = "rgba(219, 39, 119, 0.6)"; break;
          case "microphone": activeColor = "rgba(5, 150, 105, 0.6)"; break;
          case "brain": activeColor = "rgba(79, 70, 229, 0.6)"; break;
        }
      } else {
        switch (type) {
          case "chip": activeColor = "rgba(168, 85, 247, 0.45)"; break;
          case "laptop": activeColor = "rgba(6, 182, 212, 0.45)"; break;
          case "phone": activeColor = "rgba(236, 72, 153, 0.45)"; break;
          case "microphone": activeColor = "rgba(52, 211, 153, 0.45)"; break;
          case "brain": activeColor = "rgba(129, 140, 248, 0.45)"; break;
        }
      }

      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 1.0;
      ctx.shadowBlur = 4;
      ctx.shadowColor = activeColor;

      model.edges.forEach((edge) => {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [type, isVisible]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none drop-shadow-[0_0_15px_rgba(6,182,212,0.15)] ${className}`}
    />
  );
}

/* ==============================================
   LAYOUT WRAPPER FOR SCROLL-FLOATERS
   ============================================== */
export default function FloatObjectsContainer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* 3D Chip near Hero/About */}
      <Scroll3DObject
        type="chip"
        className="absolute top-[18%] left-[4%] hidden lg:block opacity-35"
      />

      {/* 3D Laptop near Projects */}
      <Scroll3DObject
        type="laptop"
        className="absolute top-[48%] right-[3%] hidden lg:block opacity-35"
      />

      {/* 3D Phone near Skills */}
      <Scroll3DObject
        type="phone"
        className="absolute top-[32%] right-[5%] hidden lg:block opacity-35"
      />

      {/* 3D Brain near Experience */}
      <Scroll3DObject
        type="brain"
        className="absolute top-[75%] left-[5%] hidden lg:block opacity-35"
      />

      {/* 3D Microphone near Contact */}
      <Scroll3DObject
        type="microphone"
        className="absolute top-[90%] right-[4%] hidden lg:block opacity-35"
      />
    </div>
  );
}

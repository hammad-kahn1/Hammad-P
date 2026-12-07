"use client";

import { useEffect, useRef, useState } from "react";

export function CatCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [blinking, setBlinking] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGPathElement>(null);
  const legFLRef = useRef<SVGLineElement>(null);
  const legFRRef = useRef<SVGLineElement>(null);
  const legBLRef = useRef<SVGLineElement>(null);
  const legBRRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isTouch || prefersReducedMotion) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let posX = -100;
    let posY = -100;
    let facing = 1;
    let phase = 0;
    let rafId = 0;
    let blinkInterval = 0;
    let blinkTimeout = 0;
    let hasPointer = false;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX + 16;
      targetY = e.clientY + 16;
      if (!hasPointer) {
        posX = targetX;
        posY = targetY;
        hasPointer = true;
      }
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, textarea",
      );
      const nextHovering = Boolean(interactive);
      setHovering((current) => current === nextHovering ? current : nextHovering);
      if (!blinkInterval) {
        blinkInterval = window.setInterval(() => {
          setBlinking(true);
          blinkTimeout = window.setTimeout(() => setBlinking(false), 140);
        }, 3600);
      }
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      hasPointer = false;
      setVisible(false);
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      if (blinkInterval) window.clearInterval(blinkInterval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
      blinkInterval = 0;
      blinkTimeout = 0;
      setBlinking(false);
    };

    const tick = (time: number) => {
      const dx = targetX - posX;
      const dy = targetY - posY;
      const dist = Math.hypot(dx, dy);

      posX += dx * 0.16;
      posY += dy * 0.16;

      if (Math.abs(dx) > 1.5) {
        facing = dx > 0 ? 1 : -1;
      }

      const isMoving = dist > 2.2;
      const isRunning = dist > 26;
      phase += isMoving ? (isRunning ? 0.28 : 0.15) : 0;

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${posX}px, ${posY}px, 0) scaleX(${facing})`;
      }

      // Gait animation
      const stride = isMoving ? (isRunning ? 26 : 16) : 0;
      const swingA = Math.sin(phase) * stride;
      const swingB = Math.sin(phase + Math.PI) * stride;
      const bounce = isMoving ? Math.abs(Math.sin(phase)) * (isRunning ? -3.2 : -1.8) : 0;

      if (bodyRef.current) {
        bodyRef.current.style.transform = `translateY(${bounce}px)`;
      }

      if (legFLRef.current) {
        legFLRef.current.style.transform = `rotate(${swingA}deg)`;
      }
      if (legBRRef.current) {
        legBRRef.current.style.transform = `rotate(${swingA}deg)`;
      }
      if (legFRRef.current) {
        legFRRef.current.style.transform = `rotate(${swingB}deg)`;
      }
      if (legBLRef.current) {
        legBLRef.current.style.transform = `rotate(${swingB}deg)`;
      }

      // Tail sway
      if (tailRef.current) {
        const tailAngle = isMoving ? Math.sin(time * 0.005) * 14 : 0;
        tailRef.current.style.transform = `rotate(${tailAngle}deg)`;
      }

      // Subtle head curiosity
      if (headRef.current) {
        const headTilt = isMoving ? Math.sin(phase * 0.5) * 3 : 0;
        headRef.current.style.transform = `rotate(${headTilt}deg)`;
      }

      if (dist > 0.8) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        posX = targetX;
        posY = targetY;
        if (containerRef.current) {
          containerRef.current.style.transform = `translate3d(${posX}px, ${posY}px, 0) scaleX(${facing})`;
        }
        rafId = 0;
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (blinkInterval) window.clearInterval(blinkInterval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
    >
      <svg
        width="44"
        height="38"
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-sm transition-transform duration-200 ${
          hovering ? "scale-110" : "scale-100"
        }`}
      >
        <g ref={bodyRef}>
          {/* Tail */}
          <path
            ref={tailRef}
            d="M16 32 C8 30, 5 20, 10 14"
            stroke="#853226"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ transformOrigin: "16px 32px" }}
          />

          {/* Back legs */}
          <line
            ref={legBLRef}
            x1="20"
            y1="36"
            x2="18"
            y2="49"
            stroke="#853226"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "20px 36px" }}
          />
          <line
            ref={legBRRef}
            x1="24"
            y1="36"
            x2="24"
            y2="49"
            stroke="#A54A3D"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "24px 36px" }}
          />

          {/* Torso */}
          <ellipse
            cx="28"
            cy="31"
            rx="13"
            ry="8.5"
            fill="#F7F1E5"
            stroke="#853226"
            strokeWidth="2.4"
          />

          {/* Front legs */}
          <line
            ref={legFLRef}
            x1="35"
            y1="36"
            x2="35"
            y2="49"
            stroke="#853226"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "35px 36px" }}
          />
          <line
            ref={legFRRef}
            x1="39"
            y1="36"
            x2="41"
            y2="49"
            stroke="#A54A3D"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "39px 36px" }}
          />

          {/* Head */}
          <g ref={headRef} style={{ transformOrigin: "43px 22px" }}>
            {/* Ears */}
            <path d="M36 16 L34 6 L42 12 Z" fill="#853226" />
            <path d="M48 15 L52 5 L43 11 Z" fill="#853226" />
            {/* Face */}
            <circle
              cx="43"
              cy="20"
              r="9"
              fill="#F7F1E5"
              stroke="#853226"
              strokeWidth="2.4"
            />
            {/* Eyes */}
            {blinking ? (
              <>
                <line x1="39" y1="19" x2="42" y2="19" stroke="#853226" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="45" y1="19" x2="48" y2="19" stroke="#853226" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="40.5" cy="19" r="1.5" fill="#853226" />
                <circle cx="46.5" cy="19" r="1.5" fill="#853226" />
              </>
            )}
            {/* Nose */}
            <path d="M42.5 22 L45.5 22 L44 23.8 Z" fill="#853226" />
          </g>
        </g>
      </svg>
    </div>
  );
}

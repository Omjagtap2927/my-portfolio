'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

const CURSOR_SIZE = 20;
const NUM_DOTS = 5;
const EASING = 0.2;

export const CustomCursor = () => {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const animationFrameRef = useRef<number>();
  const [isMoving, setIsMoving] = useState(false);
  const moveTimeoutRef = useRef<NodeJS.Timeout>();
  const [touchPoint, setTouchPoint] = useState<{ x: number; y: number; active: boolean } | null>(null);

  const mouse = useRef({ x: -CURSOR_SIZE, y: -CURSOR_SIZE });
  const dots = useRef(
    Array(NUM_DOTS).fill(null).map(() => ({ x: -CURSOR_SIZE, y: -CURSOR_SIZE }))
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (isMobile) {
      const handleTouchStart = (e: TouchEvent) => {
        const touch = e.touches[0];
        setTouchPoint({ x: touch.clientX, y: touch.clientY, active: true });
        setTimeout(() => {
          setTouchPoint(prev => prev ? { ...prev, active: false } : null);
        }, 200);
      };
      window.addEventListener('touchstart', handleTouchStart);
      return () => window.removeEventListener('touchstart', handleTouchStart);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setIsMoving(true);
      clearTimeout(moveTimeoutRef.current);
      moveTimeoutRef.current = setTimeout(() => setIsMoving(false), 200);
    };

    const animateDots = () => {
      let x = mouse.current.x;
      let y = mouse.current.y;

      dots.current.forEach((dot, index) => {
        dot.x += (x - dot.x) * EASING;
        dot.y += (y - dot.y) * EASING;

        if (dotsRef.current[index]) {
          dotsRef.current[index]!.style.transform = `translate(${dot.x - CURSOR_SIZE / 2}px, ${dot.y - CURSOR_SIZE / 2}px)`;
        }

        x = dot.x;
        y = dot.y;
      });

      animationFrameRef.current = requestAnimationFrame(animateDots);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animateDots();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      clearTimeout(moveTimeoutRef.current);
    };
  }, [mounted, isMobile]);

  if (!mounted) return null;

  if (isMobile) {
    return (
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]">
        {touchPoint && (
          <div
            className="absolute rounded-full border-2 border-primary bg-primary/20"
            style={{
              width: CURSOR_SIZE * 1.5,
              height: CURSOR_SIZE * 1.5,
              left: touchPoint.x,
              top: touchPoint.y,
              transform: 'translate(-50%, -50%) scale(0)',
              animation: touchPoint.active ? 'tap-effect 0.3s ease-out forwards' : 'none',
            }}
          />
        )}
        <style jsx>{`
          @keyframes tap-effect {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
            50% { transform: translate(-50%, -50%) scale(1); }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]">
      {dots.current.map((_, i) => {
        const scale = (NUM_DOTS - i) / NUM_DOTS;
        return (
          <div
            key={i}
            ref={(el) => { dotsRef.current[i] = el; }}
            className="absolute rounded-full border-2 border-primary"
            style={{
              width: CURSOR_SIZE,
              height: CURSOR_SIZE,
              transform: `scale(${scale})`,
              transition: 'transform 0.2s ease-out, opacity 0.3s ease-out',
              opacity: isMoving ? 1 : (i === 0 ? 1 : 0),
              filter: isMoving ? `blur(${i * 1}px)` : 'blur(0px)',
            }}
          />
        );
      })}
    </div>
  );
};

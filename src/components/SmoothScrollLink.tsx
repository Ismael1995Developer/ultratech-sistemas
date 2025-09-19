"use client";

import React from "react";

interface SmoothScrollLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  offset?: number;   // para ajustar altura fixa de header
  duration?: number; // duração da animação em ms
}

const SmoothScrollLink: React.FC<SmoothScrollLinkProps> = ({
  to,
  children,
  className,
  offset = 0,
  duration = 800,
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const target = document.querySelector(to);
    if (!target) return;

    const startY = window.scrollY;
    const endY = target.getBoundingClientRect().top + window.scrollY - offset;
    const distance = endY - startY;
    let startTime: number | null = null;

    function animation(currentTime: number) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      // EaseInOutCubic
      const easing =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startY + distance * easing);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  };

  return (
    <a href={to} onClick={handleClick}>
      {children}
    </a>
  );
};

export default SmoothScrollLink;

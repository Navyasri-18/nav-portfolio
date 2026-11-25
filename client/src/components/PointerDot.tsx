import { useEffect, useRef, useState } from "react";

export default function PointerDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Only enable on devices with fine pointer (mouse / trackpad)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updatePointerType = () => {
      setIsTouchDevice(!mediaQuery.matches);
    };
    updatePointerType();

    if (!mediaQuery.matches) {
      mediaQuery.addEventListener("change", updatePointerType);
      return () => mediaQuery.removeEventListener("change", updatePointerType);
    }

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let hasMoved = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        currentX = mouseX;
        currentY = mouseY;
        hasMoved = true;
      }
      setIsVisible(true);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseDown = () => {
      setIsClicked(true);
    };

    const onMouseUp = () => {
      setIsClicked(false);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          "a, button, input, textarea, select, [role='button'], .cursor-pointer"
        )
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);
    mediaQuery.addEventListener("change", updatePointerType);

    // Smooth RAF loop with gentle lerp for fluid, slight lagging animation
    const animate = () => {
      // Lerp factor (0.22 provides a responsive yet delightfully smooth trail)
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      mediaQuery.removeEventListener("change", updatePointerType);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-300 select-none will-change-transform ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
      }}
    >
      <div
        className={`rounded-full transition-all duration-200 ease-out flex items-center justify-center ${
          isHovered
            ? "w-5 h-5 bg-blue-500/85 shadow-[0_0_16px_4px_rgba(59,130,246,0.65)] scale-110"
            : isClicked
            ? "w-2 h-2 bg-blue-600 shadow-[0_0_8px_2px_rgba(37,99,235,0.7)] scale-90"
            : "w-2.5 h-2.5 bg-blue-500 dark:bg-blue-400 shadow-[0_0_12px_2px_rgba(59,130,246,0.75)]"
        }`}
      >
        {/* Subtle luminous pinpoint core */}
        <span
          className={`rounded-full bg-white transition-all duration-200 ${
            isHovered
              ? "w-1.5 h-1.5 opacity-95 shadow-[0_0_4px_#fff]"
              : "w-1 h-1 opacity-80"
          }`}
        />
      </div>
    </div>
  );
}

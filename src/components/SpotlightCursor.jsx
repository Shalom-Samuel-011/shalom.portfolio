import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function SpotlightCursor() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
    const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

    useEffect(() => {
        if (window.matchMedia("(pointer: coarse)").matches) return undefined;

        const handlePointerMove = (event) => {
            cursorX.set(event.clientX);
            cursorY.set(event.clientY);
        };

        window.addEventListener("pointermove", handlePointerMove);
        return () => window.removeEventListener("pointermove", handlePointerMove);
    }, [cursorX, cursorY]);

    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
        return null;
    }

    return (
        <motion.div
            aria-hidden="true"
            style={{ x: smoothX, y: smoothY }}
            className="pointer-events-none fixed left-0 top-0 z-[5] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta"
        />
    );
}

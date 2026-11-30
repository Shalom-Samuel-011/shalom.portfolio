import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function Hero() {
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const smoothX = useSpring(pointerX, { stiffness: 80, damping: 20 });
    const smoothY = useSpring(pointerY, { stiffness: 80, damping: 20 });
    const orbX = useTransform(smoothX, [-300, 300], [-18, 18]);
    const orbY = useTransform(smoothY, [-300, 300], [-18, 18]);

    function handlePointerMove(event) {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(event.clientX - (bounds.left + bounds.width / 2));
        pointerY.set(event.clientY - (bounds.top + bounds.height / 2));
    }

    return (
        <section
            id="about"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
                pointerX.set(0);
                pointerY.set(0);
            }}
            className="relative py-20 sm:py-28 md:py-36 flex flex-col items-start w-full"
        >
            <motion.div
                aria-hidden="true"
                style={{ x: orbX, y: orbY }}
                className="absolute right-[-12%] top-16 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl pointer-events-none"
            />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-brown border border-brown text-terracotta text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6"
            >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Available for Full-Time Roles</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight max-w-5xl"
            >
                Building high-performance <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cream via-terracotta to-navy">
                    web applications.
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl text-cream/75 max-w-3xl mb-10 leading-relaxed"
            >
                I’m a Full-Stack Web Developer based in Delhi at Netaji Subhas
                University of Technology (NSUT). I build scalable applications
                with React, Next.js, TypeScript, Node.js, Express, MongoDB,
                Tailwind CSS, and Framer Motion.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
                <motion.a
                    href="#projects"
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-terracotta text-cream font-bold px-7 py-3.5 rounded-full hover:bg-[#ad7862] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-ink/20 text-center"
                >
                    Explore Work <ArrowUpRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                    href="/resume.pdf"
                    download="Shalom_Samuel_CV.pdf"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="border border-brown bg-brown/50 hover:bg-muted text-cream font-semibold px-7 py-3.5 rounded-full transition-colors text-center"
                >
                    Download CV
                </motion.a>
            </motion.div>
        </section>
    );
}

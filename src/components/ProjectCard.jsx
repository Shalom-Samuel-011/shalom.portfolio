import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CircleCheck, Code2, GitBranch, ExternalLink } from "lucide-react";

export default function ProjectCard({ project }) {
    const [showCardMessage, setShowCardMessage] = useState(false);
    const rotateXValue = useMotionValue(0);
    const rotateYValue = useMotionValue(0);
    const rotateX = useSpring(rotateXValue, { stiffness: 180, damping: 22 });
    const rotateY = useSpring(rotateYValue, { stiffness: 180, damping: 22 });
    const glareX = useTransform(rotateY, [-8, 8], ["25%", "75%"]);
    const glareY = useTransform(rotateX, [-8, 8], ["25%", "75%"]);
    const isInteractiveCard = project.isCurrentSite || project.isInDevelopment;
    const cardMessage = project.isCurrentSite ? "You're here" : "In development";

    useEffect(() => {
        if (!showCardMessage) return;

        const timeoutId = window.setTimeout(() => {
            setShowCardMessage(false);
        }, 3000);

        return () => window.clearTimeout(timeoutId);
    }, [showCardMessage]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const bounds = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                rotateYValue.set(x * 10);
                rotateXValue.set(y * -10);
            }}
            onPointerLeave={() => {
                rotateXValue.set(0);
                rotateYValue.set(0);
            }}
            className="group min-h-[360px] bg-brown/40 border border-brown/80 rounded-2xl p-8 flex flex-col justify-between hover:border-muted hover:bg-brown/70 transition-colors relative overflow-hidden will-change-transform"
        >
            <motion.div
                aria-hidden="true"
                style={{
                    left: glareX,
                    top: glareY,
                    background: "radial-gradient(circle, rgba(254,215,165,.22), transparent 68%)",
                }}
                className="absolute z-20 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 blur-md transition-opacity"
            />
            {isInteractiveCard ? (
                <button
                    type="button"
                    onClick={() => setShowCardMessage(true)}
                    aria-label={`Show ${cardMessage} message`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                />
            ) : project.liveUrl ? (
                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} deployment`}
                    className="absolute inset-0 z-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                />
            ) : null}

            <AnimatePresence mode="wait" initial={false}>
                {showCardMessage ? (
                    <motion.div
                        key="here-message"
                        initial={{ opacity: 0, scale: 0.85, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -6 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 text-cream pointer-events-none"
                    >
                        {project.isCurrentSite ? (
                            <CircleCheck className="h-10 w-10 text-terracotta" />
                        ) : (
                            <Code2 className="h-10 w-10 text-terracotta" />
                        )}
                        <span className="text-2xl font-bold">{cardMessage}</span>
                    </motion.div>
                ) : (
                    <motion.div
                        key="project-content"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 flex flex-1 flex-col justify-between pointer-events-none"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-mono text-terracotta bg-terracotta/15 px-3 py-1 rounded-full border border-terracotta/40">
                                    {project.category}
                                </span>
                                <div className="flex items-center gap-3 text-cream/75">
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`View ${project.title} source code on GitHub`}
                                        className="pointer-events-auto hover:text-cream transition-colors"
                                    >
                                        <GitBranch className="w-5 h-5" />
                                    </a>
                                    {project.liveUrl && !project.isCurrentSite && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={`Open ${project.title} deployment`}
                                            className="pointer-events-auto hover:text-cream transition-colors"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 group-hover:text-terracotta transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-cream/75 text-sm leading-relaxed mb-6">
                                {project.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-brown/60">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs text-cream/75 font-mono"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

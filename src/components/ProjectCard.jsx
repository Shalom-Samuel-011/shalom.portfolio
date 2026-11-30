import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CircleCheck, Code2, GitBranch, ExternalLink } from "lucide-react";

export default function ProjectCard({ project }) {
    const [showCardMessage, setShowCardMessage] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const rotateXValue = useMotionValue(0);
    const rotateYValue = useMotionValue(0);
    const rotateX = useSpring(rotateXValue, { stiffness: 180, damping: 22 });
    const rotateY = useSpring(rotateYValue, { stiffness: 180, damping: 22 });
    const glareX = useTransform(rotateY, [-8, 8], ["25%", "75%"]);
    const glareY = useTransform(rotateX, [-8, 8], ["25%", "75%"]);
    const isInteractiveCard = project.isCurrentSite || project.isInDevelopment;
    const cardMessage = project.isCurrentSite ? "You're here" : "In development";
    const containPreview = project.previewImageFit === "contain";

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
            onHoverStart={() => setShowPreview(true)}
            onHoverEnd={() => setShowPreview(false)}
            onFocusCapture={() => setShowPreview(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                    setShowPreview(false);
            }}
            className={`group min-h-[360px] bg-brown/40 rounded-2xl p-8 flex flex-col justify-between hover:bg-brown/70 transition-colors relative overflow-hidden will-change-transform ${
                showPreview && project.previewImage
                    ? "border-0"
                    : "border border-brown/80 hover:border-muted"
            }`}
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
            <AnimatePresence>
                {project.previewImage && showPreview && (
                    <motion.div
                        key="project-preview"
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: 4 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        aria-hidden="true"
                        className="absolute inset-0 z-[15] overflow-hidden bg-ink pointer-events-none"
                    >
                        <div className="relative h-full w-full">
                            {containPreview && (
                                <img
                                    src={project.previewImage}
                                    alt=""
                                    className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-50"
                                />
                            )}
                            <motion.img
                                src={project.previewImage}
                                alt=""
                                initial={{
                                    opacity: 0,
                                    scale: containPreview ? 0.98 : 1.08,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: containPreview ? 1 : 1.1,
                                }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                style={{
                                    objectPosition:
                                        project.previewImagePosition || "center",
                                }}
                                className={`absolute inset-0 h-full w-full ${
                                    containPreview
                                        ? "object-contain p-2"
                                        : "object-cover"
                                }`}
                            />
                            {!containPreview &&
                                (project.previewLabel ||
                                    project.previewCaption) && (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" />
                                    {project.previewLabel && (
                                        <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 bg-ink/70 px-3 py-2 backdrop-blur-sm">
                                            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-cream/50" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-cream/30" />
                                            <span className="ml-2 text-[10px] font-medium tracking-wide text-cream/80">
                                                {project.previewLabel}
                                            </span>
                                        </div>
                                    )}
                                    {project.previewCaption && (
                                        <motion.span
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.12,
                                                duration: 0.25,
                                            }}
                                            className="absolute bottom-4 left-4 text-sm font-semibold text-cream drop-shadow"
                                        >
                                            {project.previewCaption}
                                        </motion.span>
                                    )}
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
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

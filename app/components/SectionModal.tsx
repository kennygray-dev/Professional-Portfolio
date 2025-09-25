"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft } from "react-icons/fa";
import Image from "next/image";
import GlassCard from "./GlassCard";
import ProjectsContent from "./sections/ProjectsContent";
import AboutContent from "./sections/AboutContent";
import ArticlesContent from "./sections/ArticlesContent";

type Section = {
    title: string;
    image: string;
};

export default function SectionModal({
    activeSection,
    sections,
    onClose,
}: {
    activeSection: number | null;
    sections: Section[];
    onClose: () => void;
}) {
    if (activeSection === null) return null;

    return (
        <AnimatePresence>
            {activeSection !== null && (
                <>
                    {/* Left animated card (hidden on mobile) */}
                    <div className="hidden sm:flex fixed left-0 top-0 h-full w-[20%] z-40 items-center justify-center pointer-events-none">
                        <motion.div
                            layoutId={`card-${activeSection}`}
                            transition={{
                                type: "spring",
                                stiffness: 120,
                                damping: 20,
                            }}
                            className="pointer-events-auto"
                        >
                            <GlassCard className="w-56 h-56 relative overflow-hidden flex items-end">
                                {sections[activeSection].image && (
                                    <Image
                                        src={sections[activeSection].image}
                                        alt={sections[activeSection].title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                )}
                                <div
                                    className="absolute bottom-0 left-0 w-full h-1/2 bg-black/40 backdrop-blur-sm shadow-lg
                    [clip-path:polygon(0_20%,15%_0,100%_0,100%_100%,0_100%)]
                    flex items-center justify-center"
                                >
                                    <span className="text-xl font-bold text-[#FAF3E0]">
                                        {sections[activeSection].title}
                                    </span>
                                </div>
                            </GlassCard>
                        </motion.div>
                    </div>

                    {/* Modal content (full width on mobile, 80% on desktop) */}
                    <motion.div
                        key="right-panel"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 100, opacity: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                        }}
                        className="fixed right-0 top-0 h-full w-full sm:w-[80%] z-50 flex items-start"
                    >
                        <div className="h-full w-full bg-black p-6 sm:p-10 overflow-auto">
                            {/* Back button + Title */}
                            <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-6 mt-[50px]">
                                <button
                                    onClick={onClose}
                                    aria-label="Back"
                                    className="text-white text-xl sm:text-2xl p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-transform duration-200 hover:scale-110"
                                >
                                    <FaChevronLeft />
                                </button>

                                <h1 className="text-4xl sm:text-[9rem] leading-tight font-bold text-white">
                                    {sections[activeSection].title}
                                </h1>
                            </div>

                            {/* Content */}
                            <div className="mt-6 sm:mt-8 text-gray-300 text-base sm:text-lg">
                                {sections[activeSection].title ===
                                    "Projects." && <ProjectsContent />}
                                {sections[activeSection].title === "About." && (
                                    <AboutContent />
                                )}
                                {sections[activeSection].title ===
                                    "Articles." && <ArticlesContent />}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

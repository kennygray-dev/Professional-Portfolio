"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaCheckCircle,
} from "react-icons/fa";
import GlassCard from "./components/GlassCard";
import SectionModal from "./components/SectionModal";

const sections = [
    { title: "Projects.", image: "/prj.png" },
    { title: "About.", image: "/abt.png" },
    { title: "Articles.", image: "/artl2.png" },
];

export default function Home() {
    const [activeSection, setActiveSection] = useState<number | null>(null);

    return (
        <main className="min-h-screen relative z-0 p-8 flex items-center justify-center">
            {/* Grid */}
            <div className="grid grid-cols-2 gap-6 w-fit relative z-10">
                {/* Profile Card */}
                <GlassCard className="w-60 h-60 flex flex-col items-center justify-center text-center p-6 relative">
                    {/* Profile Image */}
                    <div
                        className="w-20 h-20 rounded-full overflow-hidden mb-4 shadow-lg shadow-black/40 border-2 border-white/20
                       transition-transform duration-500 ease-out will-change-transform hover:scale-105"
                    >
                        <img
                            src="/mee.jpg"
                            alt="Ken"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex items-center mb-2">
                        <h1 className="text-base font-bold text-[#FAF3E0] mr-2">
                            Ken Agbapuonwu
                        </h1>
                        <FaCheckCircle className="text-green-400 text-lg" />
                    </div>

                    <p className="text-green-300 text-sm mb-4 tracking-wide">
                        Full Stack Developer
                    </p>

                    <div className="flex gap-4 text-3xl">
                        <a
                            href="https://github.com/kennygray-dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-green-300 transition-colors duration-200"
                        >
                            <FaGithub />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/ken-agbapuonwu-3134bab5/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-green-300 transition-colors duration-200"
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href="mailto:kenagbapuonwu@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-green-300 transition-colors duration-200"
                        >
                            <FaEnvelope />
                        </a>
                    </div>
                </GlassCard>

                {/* Section cards */}
                {sections.map((section, idx) =>
                    activeSection === idx ? (
                        <div key={idx} className="w-60 h-60" />
                    ) : (
                        <motion.div
                            key={idx}
                            layoutId={`card-${idx}`}
                            onClick={() => setActiveSection(idx)}
                            className="cursor-pointer"
                            transition={{
                                type: "spring",
                                stiffness: 120,
                                damping: 20,
                            }}
                        >
                            <GlassCard className="w-50 h-50 relative overflow-hidden flex items-end transition-transform duration-500 ease-out will-change-transform hover:scale-105">
                                {section.image && (
                                    <img
                                        src={section.image}
                                        alt={section.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                )}

                                {/* Overlay */}
                                <div
                                    className="absolute bottom-0 left-0 w-full h-1/2 bg-black/45 backdrop-blur-sm shadow-lg
                              [clip-path:polygon(0_20%,15%_0,100%_0,100%_100%,0_100%)]
                              flex items-center justify-center"
                                >
                                    <span className="text-2xl font-bold text-[#FAF3E0] tracking-wide">
                                        {section.title}
                                    </span>
                                </div>
                            </GlassCard>
                        </motion.div>
                    )
                )}
            </div>

            {/* Modal */}
            <SectionModal
                activeSection={activeSection}
                sections={sections}
                onClose={() => setActiveSection(null)}
            />
        </main>
    );
}

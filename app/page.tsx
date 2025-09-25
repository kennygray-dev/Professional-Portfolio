"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaCheckCircle,
} from "react-icons/fa";
import Image from "next/image"; // ✅ import Next.js Image
import GlassCard from "./components/GlassCard";
import SectionModal from "./components/SectionModal";

const sections = [
    { title: "Projects.", image: "/prj.png" },
    { title: "About.", image: "/abt4.png" },
    { title: "Articles.", image: "/artl2.png" },
];

function Home() {
    const [activeSection, setActiveSection] = useState<number | null>(null);

    return (
        <main className="min-h-screen relative z-0 p-6 sm:p-8 flex items-center justify-center">
            {/* Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 w-fit relative z-10">
                {/* Profile Card */}
                <GlassCard className="w-40 h-40 sm:w-60 sm:h-60 flex flex-col items-center justify-center text-center p-4 sm:p-6 relative">
                    {/* Profile Image */}
                    <div
                        className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-3 sm:mb-4 shadow-lg shadow-black/40 border-2 border-white/20
                       transition-transform duration-500 ease-out will-change-transform hover:scale-105"
                    >
                        <Image
                            src="/mee.jpg"
                            alt="Ken"
                            width={80} // match container size
                            height={80} // match container size
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex items-center mb-1 sm:mb-2">
                        <h1 className="text-sm sm:text-base font-bold text-[#FAF3E0] mr-2">
                            Ken Agbapuonwu
                        </h1>
                        <FaCheckCircle className="text-green-400 text-base sm:text-lg" />
                    </div>

                    <p className="text-green-300 text-xs sm:text-sm mb-2 sm:mb-4 tracking-wide">
                        Full Stack Developer
                    </p>

                    <div className="flex gap-3 sm:gap-4 text-xl sm:text-3xl">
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
                        <div key={idx} className="w-40 h-40 sm:w-60 sm:h-60" />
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
                            <GlassCard className="w-40 h-40 sm:w-[200px] sm:h-[200px] relative overflow-hidden flex items-end transition-transform duration-500 ease-out will-change-transform hover:scale-105">
                                {section.image && (
                                    <Image
                                        src={section.image}
                                        alt={section.title}
                                        fill // ✅ makes it cover parent
                                        className="object-cover"
                                    />
                                )}

                                {/* Overlay */}
                                <div
                                    className="absolute bottom-0 left-0 w-full h-1/2 bg-black/45 backdrop-blur-sm shadow-lg
                              [clip-path:polygon(0_20%,15%_0,100%_0,100%_100%,0_100%)]
                              flex items-center justify-center"
                                >
                                    <span className="text-lg sm:text-2xl font-bold text-[#FAF3E0] tracking-wide">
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

export default Home;

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft } from "react-icons/fa";
import GlassCard from "./GlassCard";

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
          {/* Left animated card */}
          <div className="fixed left-0 top-0 h-full w-[20%] z-40 flex items-center justify-center pointer-events-none">
            <motion.div
              layoutId={`card-${activeSection}`}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="pointer-events-auto"
            >
              <GlassCard className="w-56 h-56 relative overflow-hidden flex items-end">
                {sections[activeSection].image && (
                  <img
                    src={sections[activeSection].image}
                    alt={sections[activeSection].title}
                    className="absolute inset-0 w-full h-full object-cover"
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

          {/* Right: modal content */}
          <motion.div
            key="right-panel"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed right-0 top-0 h-full w-[80%] z-50 flex items-start"
          >
            <div className="h-full w-full bg-black p-10 overflow-auto">
              {/* Back button + Title */}
              <div className="flex items-center gap-6">
                <button
                  onClick={onClose}
                  aria-label="Back"
                  className="text-white text-2xl p-3 rounded-full bg-white/10 hover:bg-white/20 transition-transform duration-200 hover:scale-110"
                >
                  <FaChevronLeft />
                </button>

                <h1 className="text-[7rem] leading-tight font-extrabold text-white">
                  {sections[activeSection].title}
                </h1>
              </div>

              {/* Content */}
              <div className="mt-8 text-gray-300 text-lg max-w-3xl">
                <p>
                  This is the content area for{" "}
                  <strong>{sections[activeSection].title}</strong>. Add your
                  detailed info, links, images, or whatever content you want
                  here.
                </p>

                <div className="mt-8 space-y-4">
                  <p className="text-gray-400">
                    — Add project descriptions, links, repo cards, or blog
                    posts here.
                  </p>
                  <p className="text-gray-400">
                    — This panel is solid black to contrast with the glass
                    card.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

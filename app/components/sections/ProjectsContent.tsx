"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "../data/projects";

export default function ProjectsContent() {
    const [selectedProject, setSelectedProject] = useState<number | null>(null);

    return (
        <section className="min-h-screen w-full flex flex-col justify-start bg-black text-gray-300 px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                {projects.map((project, idx) => (
                    <div key={project.id} className="flex flex-col">
                        <div
                            className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl group cursor-pointer"
                            onClick={() => setSelectedProject(idx)}
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition duration-300 group-hover:brightness-75"
                            />
                        </div>

                        <h3 className="mt-4 text-lg font-semibold text-white">
                            {project.title}
                        </h3>

                        <div className="flex mt-2">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-1 rounded-full border border-white/40 text-sm text-white hover:bg-white/10 transition"
                            >
                                View
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {selectedProject !== null && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-lg z-50 flex items-center justify-center p-6"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="bg-black rounded-2xl overflow-hidden flex flex-col lg:flex-row w-full max-w-5xl max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative w-full lg:w-1/2">
                            <div className="relative w-full aspect-[4/3]">
                                <Image
                                    src={projects[selectedProject].image}
                                    alt={projects[selectedProject].title}
                                    fill
                                    className="object-cover rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none"
                                />
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2 p-6 flex flex-col text-white overflow-y-auto">
                            <h2 className="text-2xl font-bold mb-4">
                                {projects[selectedProject].title}
                            </h2>

                            <p className="text-gray-300 mb-4">
                                {projects[selectedProject].description ??
                                    "Detailed description of the project goes here."}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {projects[selectedProject].stack?.map(
                                    (tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs rounded-full border border-white/30 text-gray-200"
                                        >
                                            {tech}
                                        </span>
                                    )
                                )}
                            </div>

                            <div className="mt-auto flex justify-end">
                                <a
                                    href={projects[selectedProject].link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-5 py-2 rounded-full border border-white/40 text-sm text-white hover:bg-white/10 transition"
                                >
                                    View
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

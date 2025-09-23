export default function AboutContent() {
    const tools = [
        {
            name: "React",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        },
        {
            name: "Next.js",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        },
        {
            name: "TypeScript",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        },
        {
            name: "JavaScript",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        },
        {
            name: "Node.js",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        },
        {
            name: "MongoDB",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
        },
        {
            name: "Tailwind",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        },

        {
            name: "Framer Motion",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        }, // placeholder icon
    ];

    return (
        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-300 p-6">
            {/* Left Side: Name & Description */}
            <div className="lg:w-1/2 space-y-6">
                <h1 className="text-4xl font-bold text-white">
                    Ken Agbapuonwu
                </h1>
                <h2 className="text-2xl font-semibold text-green-400">
                    Full Stack Developer
                </h2>
                <div className="space-y-4 text-gray-300">
                    <p>
                        Hi, I’m Ken Agbapuonwu 👋 — a passionate Full Stack
                        Developer who enjoys creating sleek UIs and scalable
                        APIs.
                    </p>
                    <p>
                        My core stack includes{" "}
                        <strong>React, Next.js, Tailwind, Node.js,</strong>
                        and <strong>MongoDB</strong>. I also love experimenting
                        with animations using <strong>Framer Motion</strong>.
                    </p>
                    <p>
                        Outside coding, I enjoy writing articles and
                        contributing to open source.
                    </p>
                </div>
            </div>

            {/* Right Side: Scrolling Tools */}
            <div className="lg:w-1/2 overflow-hidden">
                <div className="relative w-full">
                    <div className="tools-track flex gap-6 animate-scroll">
                        {tools.concat(tools).map((tool, idx) => (
                            <img
                                key={idx}
                                src={tool.src}
                                alt={tool.name}
                                title={tool.name}
                                className="h-12 w-auto"
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* CSS for animation */}
            <style jsx>{`
                @keyframes scroll {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
                .animate-scroll {
                    display: flex;
                    width: max-content;
                    animation: scroll 20s linear infinite;
                }
            `}</style>
        </div>
    );
}

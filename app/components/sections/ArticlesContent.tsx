export default function ArticlesContent() {
    return (
        <div className="space-y-6 text-gray-300">
            <p>
                I occasionally write articles to share my knowledge on web
                development.
            </p>

            <ul className="list-disc list-inside space-y-2">
                <li>
                    <a href="#" className="text-green-400 hover:underline">
                        Optimizing Next.js Performance
                    </a>
                </li>
                <li>
                    <a href="#" className="text-green-400 hover:underline">
                        Getting Started with Framer Motion
                    </a>
                </li>
                <li>
                    <a href="#" className="text-green-400 hover:underline">
                        Building Scalable APIs with Node.js
                    </a>
                </li>
            </ul>
        </div>
    );
}

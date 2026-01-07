import {
    FloatingIconsHero,
} from '@/components/ui/floating-icons-hero-section';

// Import icons
import {
    SiPython, SiCplusplus, SiMysql, SiJavascript, SiC, SiDotnet,
    SiReact, SiNodedotjs, SiNextdotjs, SiDjango, SiSpringboot, SiHtml5, SiCss3,
    SiAmazon, SiGooglecloud,
    SiPostgresql, SiOracle, SiMongodb, SiApachecassandra, SiApachekafka, SiRabbitmq,
    SiDocker, SiKubernetes, SiGit, SiJenkins,
    SiGraphql, SiPytorch, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy, SiOpencv, SiKeras
} from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { FaJava, FaDatabase } from "react-icons/fa6";

// Configuration for icons
// Using a mix of icons to cover the requested list.
// Some specific ones like TestNG, Mockito might not have direct Simple Icons, substituting or using close matches if available,
// otherwise I will omit or use generics for now, but I'll try to include as many exact matches as possible.

const ICONS_LIST = [
    // Languages
    { icon: SiPython, color: "#3776AB" }, // Python
    { icon: FaJava, color: "#007396" },   // Java
    { icon: SiCplusplus, color: "#00599C" }, // C++
    { icon: SiJavascript, color: "#F7DF1E" }, // JavaScript
    { icon: FaDatabase, color: "#003B57" }, // SQL (Generic)
    { icon: SiHtml5, color: "#E34F26" }, // HTML5
    { icon: SiCss3, color: "#1572B6" }, // CSS

    // Frameworks
    { icon: SiReact, color: "#61DAFB" }, // React
    { icon: SiNodedotjs, color: "#339933" }, // Node.js
    { icon: SiNextdotjs, color: "#000000" }, // Next.js
    { icon: SiDjango, color: "#092E20" }, // Django
    { icon: SiSpringboot, color: "#6DB33F" }, // Spring Boot

    // Cloud & DB
    { icon: SiAmazon, color: "#FF9900" }, // AWS
    { icon: VscAzureDevops, color: "#0078D7" }, // Azure (DevOps icon as proxy or SiMicrosoftazure)
    { icon: SiPostgresql, color: "#4169E1" }, // PostgreSQL
    { icon: SiMysql, color: "#4479A1" }, // MySQL
    { icon: SiOracle, color: "#F80000" }, // Oracle
    { icon: SiMongodb, color: "#47A248" }, // MongoDB
    { icon: SiApachecassandra, color: "#1287B1" }, // Cassandra

    // Tools / DevOps
    { icon: SiApachekafka, color: "#231F20" }, // Kafka
    { icon: SiRabbitmq, color: "#FF6600" }, // RabbitMQ
    { icon: SiDocker, color: "#2496ED" }, // Docker
    { icon: SiKubernetes, color: "#326CE5" }, // Kubernetes
    { icon: SiGit, color: "#F05032" }, // Git
    { icon: SiJenkins, color: "#D24939" }, // Jenkins

    // AI / ML / Data
    { icon: SiPytorch, color: "#EE4C2C" }, // PyTorch
    { icon: SiTensorflow, color: "#FF6F00" }, // TensorFlow
    { icon: SiScikitlearn, color: "#F7931E" }, // Scikit-learn
    { icon: SiPandas, color: "#150458" }, // Pandas
    { icon: SiNumpy, color: "#013243" }, // NumPy
    { icon: SiOpencv, color: "#5C3EE8" }, // OpenCV
    { icon: SiKeras, color: "#D00000" }, // Keras

    { icon: SiC, color: "#A8B9CC" },
    { icon: SiDotnet, color: "#512BD4" },
    { icon: SiGooglecloud, color: "#4285F4" },
    { icon: SiGraphql, color: "#E10098" },
];

// Generate positions
const demoIcons = (() => {
    // We have ~35-40 icons. layout in a grid to avoid overlaps.
    const cols = 8;
    const rows = 6;
    const validPositions: { r: number, c: number }[] = [];

    // Create a grid of positions
    // Exclude center area for text?
    // Center is approx rows 2-3, cols 2-5
    const exclusionRows = [2, 3];
    const exclusionCols = [2, 3, 4, 5];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (!(exclusionRows.includes(r) && exclusionCols.includes(c))) {
                validPositions.push({ r, c });
            }
        }
    }

    // Shuffle positions
    const shuffledPositions = [...validPositions].sort(() => Math.random() - 0.5);

    // Map icons to positions
    return ICONS_LIST.map((item, index) => {
        const pos = shuffledPositions[index % shuffledPositions.length];

        // Adjust grid to have 10% padding on left and right (80% usable width)
        const usableWidth = 80;
        const startX = 10;

        const colWidth = usableWidth / cols;

        // Adjust grid to have 10% padding on top and bottom (80% usable height)
        const usableHeight = 80;
        const startY = 10;
        const rowHeight = usableHeight / rows;

        // Add some random jitter within the cell
        const left = startX + (pos.c * colWidth) + (Math.random() * (colWidth * 0.6));
        const top = startY + (pos.r * rowHeight) + (Math.random() * (rowHeight * 0.6));

        // Randomize size and opacity slightly
        // Reduced size by ~10% (Original: 1.2 - 1.8 -> New: 1.08 - 1.62)
        const size = Math.random() * (1.62 - 1.08) + 1.08;
        const opacity = Math.random() * (0.8 - 0.4) + 0.4;

        return {
            id: index.toString(),
            icon: item.icon,
            color: item.color,
            style: {
                left: `${left}%`,
                top: `${top}%`,
                fontSize: `${size}rem`,
                opacity: opacity,
                color: item.color,
                position: 'absolute' as const,
            }
        };
    });
})();

export function TechStack() {
    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero
                title="Tech Stack I Use"
                subtitle="A comprehensive collection of languages, frameworks, and tools I work with to build scalable solutions."
                ctaText="View My Work"
                ctaHref="/#projects"
                icons={demoIcons}
                className="text-black py-24 md:py-32" // Added padding to ensure height
            />
        </div>
    );
}

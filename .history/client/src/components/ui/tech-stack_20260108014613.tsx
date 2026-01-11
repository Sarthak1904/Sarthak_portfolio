import * as React from 'react';
import { FloatingIconsHero } from '@/components/ui/floating-icons-hero-section';
import { InteractiveHead } from '@/components/ui/interactive-head';

// Import all your icons
import {
    SiPython, SiCplusplus, SiMysql, SiJavascript, SiC, SiDotnet,
    SiReact, SiNodedotjs, SiNextdotjs, SiDjango, SiSpringboot, SiHtml5, SiCss3,
    SiAmazon, SiGooglecloud, SiPostgresql, SiOracle, SiMongodb, SiApachecassandra, 
    SiApachekafka, SiRabbitmq, SiDocker, SiKubernetes, SiGit, SiJenkins,
    SiGraphql, SiPytorch, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy, SiOpencv, SiKeras
} from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { FaJava, FaDatabase } from "react-icons/fa6";

// --- CONFIGURATION ---

// 1. THE ICONS LIST (36 items)
const ICONS_LIST = [
    { icon: SiPython, color: "#3776AB" }, { icon: SiCplusplus, color: "#00599C" },
    { icon: SiMysql, color: "#4479A1" }, { icon: SiJavascript, color: "#F7DF1E" },
    { icon: SiC, color: "#A8B9CC" }, { icon: SiDotnet, color: "#512BD4" },
    { icon: SiReact, color: "#61DAFB" }, { icon: SiNodedotjs, color: "#339933" },
    { icon: SiNextdotjs, color: "#000000" }, { icon: SiDjango, color: "#092E20" },
    { icon: SiSpringboot, color: "#6DB33F" }, { icon: SiHtml5, color: "#E34F26" },
    { icon: SiCss3, color: "#1572B6" }, { icon: SiAmazon, color: "#FF9900" },
    { icon: SiGooglecloud, color: "#4285F4" }, { icon: SiPostgresql, color: "#41699E" },
    { icon: SiOracle, color: "#F80000" }, { icon: SiMongodb, color: "#47A248" },
    { icon: SiApachecassandra, color: "#1287B1" }, { icon: SiApachekafka, color: "#231F20" },
    { icon: SiRabbitmq, color: "#FF6600" }, { icon: SiDocker, color: "#2496ED" },
    { icon: SiKubernetes, color: "#326CE5" }, { icon: SiGit, color: "#F05032" },
    { icon: SiJenkins, color: "#D24939" }, { icon: SiGraphql, color: "#E10098" },
    { icon: SiPytorch, color: "#EE4C2C" }, { icon: SiTensorflow, color: "#FF6F00" },
    { icon: SiScikitlearn, color: "#F7931E" }, { icon: SiPandas, color: "#150458" },
    { icon: SiNumpy, color: "#013243" }, { icon: SiOpencv, color: "#5C3EE8" },
    { icon: SiKeras, color: "#D00000" }, { icon: VscAzureDevops, color: "#0078D7" },
    { icon: FaJava, color: "#007396" }, { icon: FaDatabase, color: "#4479A1" },
];

// 2. DESKTOP POSITIONS (Exactly mimicking the reference image)
// Coordinates are in percentages { x, y }.
// Designed to create a wide oval halo with a clear gap for the head and shoulders.
const DESKTOP_POSITIONS = [
    // Top Arc
    { x: 50, y: 3 }, { x: 42, y: 6 }, { x: 58, y: 6 }, { x: 34, y: 10 }, { x: 66, y: 10 }, { x: 27, y: 15 }, { x: 73, y: 15 },
    // Left Side Inner Arc (closer to head)
    { x: 28, y: 26 }, { x: 24, y: 35 }, { x: 21, y: 45 }, { x: 22, y: 55 }, { x: 26, y: 64 },
    // Left Side Outer Arc
    { x: 20, y: 22 }, { x: 14, y: 30 }, { x: 10, y: 38 }, { x: 8, y: 47 }, { x: 9, y: 56 }, { x: 13, y: 65 },
    // Right Side Inner Arc (closer to head)
    { x: 72, y: 26 }, { x: 76, y: 35 }, { x: 79, y: 45 }, { x: 78, y: 55 }, { x: 74, y: 64 },
    // Right Side Outer Arc
    { x: 80, y: 22 }, { x: 86, y: 30 }, { x: 90, y: 38 }, { x: 92, y: 47 }, { x: 91, y: 56 }, { x: 87, y: 65 },
    // Bottom Corners & Far Edges (fillers)
    { x: 34, y: 68 }, { x: 66, y: 68 }, { x: 50, y: 70 },
    { x: 4, y: 20 }, { x: 96, y: 20 }, { x: 4, y: 60 }, { x: 96, y: 60 }
];

// 3. MOBILE POSITIONS (Taller, narrower layout for phones)
// Keeps icons on the sides and vertically distributed.
const MOBILE_POSITIONS = [
    // Top cluster
    { x: 30, y: 5 }, { x: 50, y: 2 }, { x: 70, y: 5 }, { x: 15, y: 12 }, { x: 85, y: 12 },
    // Left column
    { x: 8, y: 25 }, { x: 12, y: 35 }, { x: 8, y: 45 }, { x: 12, y: 55 }, { x: 8, y: 65 }, { x: 20, y: 20 }, { x: 25, y: 30 }, { x: 20, y: 40 }, { x: 25, y: 50 }, { x: 20, y: 60 }, { x: 25, y: 70 },
    // Right column
    { x: 92, y: 25 }, { x: 88, y: 35 }, { x: 92, y: 45 }, { x: 88, y: 55 }, { x: 92, y: 65 }, { x: 80, y: 20 }, { x: 75, y: 30 }, { x: 80, y: 40 }, { x: 75, y: 50 }, { x: 80, y: 60 }, { x: 75, y: 70 },
    // Bottom cluster
    { x: 20, y: 78 }, { x: 40, y: 75 }, { x: 60, y: 75 }, { x: 80, y: 78 }, { x: 50, y: 82 }
];


// --- COMPONENT ---

export function TechStack() {
    // State to track if the view is mobile
    const [isMobile, setIsMobile] = React.useState(false);

    // Effect to detect screen size changes
    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        // Initial check
        checkMobile();
        // Add listener for resize events
        window.addEventListener('resize', checkMobile);
        // Cleanup listener
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Select the correct position map based on the state
    const positions = isMobile ? MOBILE_POSITIONS : DESKTOP_POSITIONS;

    // Create the final list of icons with positions and sizes
    const demoIcons = ICONS_LIST.map((item, index) => {
        // Get the position, default to 0,0 if something goes wrong
        const pos = positions[index] || { x: 0, y: 0 };
        
        // Determine size: bigger on desktop, smaller on mobile.
        // Alternating sizes for visual interest.
        let size;
        if (isMobile) {
            size = index % 2 === 0 ? 50 : 35;
        } else {
            size = index % 2 === 0 ? 80 : 55;
        }

        return {
            id: index.toString(),
            icon: item.icon,
            color: item.color,
            size: size,
            style: {
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                opacity: 1, // Ensure icons are visible
                color: item.color,
                position: 'absolute' as const,
                zIndex: 10, // Low z-index so they are behind the head/text
            }
        };
    });

    return (
        <div className="relative w-full overflow-hidden bg-white">
            {/* FloatingIconsHero container. 
                Adjusted padding and height for better mobile/desktop experience.
            */}
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black py-12 md:py-24 min-h-[80vh] md:min-h-screen relative"
            >
                <div className="flex flex-col items-center justify-center h-full w-full relative">
                    
                    {/* The Interactive Head Figurine.
                        zIndex: 50 ensures it's always on top of the icons.
                        mt-[-80px] pulls it up into the center of the halo.
                    */}
                    <div className="w-[260px] md:w-[380px] relative z-[50] mb-8 md:mb-0 md:mt-[-80px]">
                        <InteractiveHead />
                    </div>

                    {/* The Text Section.
                        zIndex: 60 ensures it's on top of everything.
                        mt-12/24 provides spacing from the head.
                    */}
                    <div className="mt-12 md:mt-24 text-center max-w-2xl px-4 relative z-[60]">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                            My Tech Stack
                        </h2>
                        <p className="text-muted-foreground text-sm md:text-xl font-medium leading-relaxed">
                            A comprehensive collection of languages, frameworks, and tools<br className="hidden md:block" />
                            I work with to build scalable solutions.
                        </p>
                    </div>
                </div>
            </FloatingIconsHero>
        </div>
    );
}
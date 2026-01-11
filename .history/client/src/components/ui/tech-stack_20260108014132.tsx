import * as React from 'react';
import { FloatingIconsHero } from '@/components/ui/floating-icons-hero-section';
import { InteractiveHead } from '@/components/ui/interactive-head';
import { useMediaQuery } from '@/hooks/use-media-query'; // Ensure you have this hook or use the simple version below

import {
    SiPython, SiCplusplus, SiMysql, SiJavascript, SiC, SiDotnet,
    SiReact, SiNodedotjs, SiNextdotjs, SiDjango, SiSpringboot, SiHtml5, SiCss3,
    SiAmazon, SiGooglecloud, SiPostgresql, SiOracle, SiMongodb, SiApachecassandra, 
    SiApachekafka, SiRabbitmq, SiDocker, SiKubernetes, SiGit, SiJenkins,
    SiGraphql, SiPytorch, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy, SiOpencv, SiKeras
} from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { FaJava, FaDatabase } from "react-icons/fa6";

// 1. Static Position Maps for Desktop vs Mobile
// Coordinates are { x, y } in percentages
const DESKTOP_POSITIONS = [
    // TOP HALO
    { x: 40, y: 10 }, { x: 50, y: 6 }, { x: 60, y: 10 }, { x: 45, y: 15 }, { x: 55, y: 15 },
    // LEFT CLUSTER (Balanced to avoid hiding)
    { x: 22, y: 15 }, { x: 12, y: 22 }, { x: 28, y: 24 }, { x: 8, y: 35 }, { x: 20, y: 38 }, 
    { x: 30, y: 45 }, { x: 15, y: 50 }, { x: 5, y: 45 }, { x: 22, y: 55 }, { x: 10, y: 10 },
    // RIGHT CLUSTER (Filling the 'Pink' empty spaces)
    { x: 78, y: 15 }, { x: 88, y: 22 }, { x: 72, y: 24 }, { x: 92, y: 35 }, { x: 80, y: 38 }, 
    { x: 70, y: 45 }, { x: 85, y: 50 }, { x: 95, y: 45 }, { x: 78, y: 55 }, { x: 90, y: 10 },
    // SHOULDERS / BUFFER AREA (Guaranteed gap)
    { x: 32, y: 12 }, { x: 68, y: 12 }, { x: 25, y: 32 }, { x: 75, y: 32 },
    { x: 18, y: 28 }, { x: 82, y: 28 }, { x: 35, y: 55 }, { x: 65, y: 55 },
    { x: 38, y: 20 }, { x: 62, y: 20 }, { x: 50, y: 65 }
];

const MOBILE_POSITIONS = [
    // Taller, narrower layout for phones
    { x: 20, y: 5 }, { x: 50, y: 2 }, { x: 80, y: 5 }, { x: 15, y: 15 }, { x: 85, y: 15 },
    { x: 10, y: 25 }, { x: 90, y: 25 }, { x: 15, y: 35 }, { x: 85, y: 35 }, { x: 10, y: 45 },
    { x: 90, y: 45 }, { x: 20, y: 55 }, { x: 80, y: 55 }, { x: 30, y: 10 }, { x: 70, y: 10 },
    { x: 5, y: 20 }, { x: 95, y: 20 }, { x: 5, y: 40 }, { x: 95, y: 40 }, { x: 50, y: 10 },
    // Pushed away from center head
    { x: 10, y: 60 }, { x: 90, y: 60 }, { x: 25, y: 65 }, { x: 75, y: 65 }, { x: 15, y: 70 },
    { x: 85, y: 70 }, { x: 30, y: 75 }, { x: 70, y: 75 }, { x: 50, y: 80 }, { x: 10, y: 75 },
    { x: 90, y: 75 }, { x: 40, y: 5 }, { x: 60, y: 5 }, { x: 20, y: 80 }, { x: 80, y: 80 }, { x: 50, y: 85 }
];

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

export function TechStack() {
    // Simple responsive detection
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const positions = isMobile ? MOBILE_POSITIONS : DESKTOP_POSITIONS;

    const demoIcons = ICONS_LIST.map((item, index) => {
        const pos = positions[index] || { x: 0, y: 0 };
        // Alternate sizes: Large icons are 85px on desktop, 55px on mobile
        const baseSize = index % 2 === 0 ? (isMobile ? 55 : 85) : (isMobile ? 35 : 50);

        return {
            id: index.toString(),
            icon: item.icon,
            color: item.color,
            size: baseSize,
            style: {
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                opacity: 1,
                color: item.color,
                position: 'absolute' as const,
                zIndex: 10,
            }
        };
    });

    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black py-12 md:py-24 h-[110vh] md:h-screen"
            >
                <div className="flex flex-col items-center justify-center h-full">
                    {/* Head figurine - Static Buffer ensured by DESKTOP_POSITIONS */}
                    <div className="w-[260px] md:w-[380px] relative z-[30] mb-8 md:mb-0 md:mt-[-80px]">
                        <InteractiveHead />
                    </div>

                    {/* Title and Description */}
                    <div className="mt-12 md:mt-24 text-center max-w-2xl px-4 relative z-[40]">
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
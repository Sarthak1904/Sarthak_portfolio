import * as React from 'react';
import { FloatingIconsHero } from '@/components/ui/floating-icons-hero-section';
import { InteractiveHead } from '@/components/ui/interactive-head';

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

// TIGHT CLOUD MAP (Desktop)
// These 36 points are hand-tuned to create a dense, centered "cloud"
const DESKTOP_POSITIONS = [
    // Top Row (Tight Cluster)
    { x: 30, y: 4 }, { x: 25, y: 7 }, { x: 25, y: 16 }, { x: 38, y: 11 }, { x: 62, y: 11 },
    // Upper Left
    { x: 32, y: 18 }, { x: 26, y: 24 }, { x: 22, y: 34 }, { x: 21, y: 46 }, { x: 24, y: 56 },
    // Upper Right
    { x: 68, y: 18 }, { x: 74, y: 24 }, { x: 78, y: 34 }, { x: 79, y: 46 }, { x: 76, y: 56 },
    // Outer Left
    { x: 16, y: 28 }, { x: 12, y: 40 }, { x: 14, y: 52 }, { x: 18, y: 62 }, { x: 25, y: 68 },
    // Outer Right (Filling the 'Pink' area)
    { x: 84, y: 28 }, { x: 88, y: 40 }, { x: 86, y: 52 }, { x: 82, y: 62 }, { x: 75, y: 68 },
    // Inner Halo (Buffer ensured around head)
    { x: 36, y: 28 }, { x: 64, y: 28 }, { x: 34, y: 40 }, { x: 66, y: 40 }, { x: 35, y: 54 }, { x: 65, y: 54 },
    // Bottom Filler
    { x: 55, y: 1 }, { x: 65, y: 0 }, { x: 72, y: 3}, { x: 38, y: 0 }, { x: 70, y: 65 }
];

// TALL CLOUD MAP (Mobile)
const MOBILE_POSITIONS = [
    { x: 50, y: 4 }, { x: 30, y: 10 }, { x: 70, y: 10 }, { x: 20, y: 18 }, { x: 80, y: 18 },
    { x: 10, y: 28 }, { x: 90, y: 28 }, { x: 15, y: 38 }, { x: 85, y: 38 }, { x: 12, y: 48 },
    { x: 88, y: 48 }, { x: 10, y: 58 }, { x: 90, y: 58 }, { x: 20, y: 68 }, { x: 80, y: 68 },
    { x: 30, y: 76 }, { x: 70, y: 76 }, { x: 50, y: 82 }, { x: 10, y: 15 }, { x: 90, y: 15 },
    { x: 5, y: 25 }, { x: 95, y: 25 }, { x: 5, y: 45 }, { x: 95, y: 45 }, { x: 5, y: 65 },
    { x: 95, y: 65 }, { x: 25, y: 88 }, { x: 75, y: 88 }, { x: 40, y: 92 }, { x: 60, y: 92 },
    { x: 15, y: 80 }, { x: 85, y: 80 }, { x: 35, y: 12 }, { x: 65, y: 12 }, { x: 25, y: 5 }, { x: 75, y: 5 }
];

export function TechStack() {
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const positions = isMobile ? MOBILE_POSITIONS : DESKTOP_POSITIONS;

    const demoIcons = ICONS_LIST.map((item, index) => {
        const pos = positions[index] || { x: 50, y: 50 };
        // Exactly matching sizes from your reference
        const size = index % 3 === 0 ? (isMobile ? 55 : 95) : (isMobile ? 38 : 65);

        return {
            id: index.toString(),
            icon: item.icon,
            color: item.color,
            size: size,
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
        <div className="relative w-full overflow-hidden bg-white mt-16 md:mt-32">
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black pt-32 pb-12 md:pt-64 md:pb-24 min-h-[90vh] md:min-h-screen"
            >
                <div className="flex flex-col items-center justify-center h-full w-full">
                    
                    {/* Centered Figurine with specific negative margin to sit inside the cloud */}
                    <div className="w-[280px] md:w-[420px] relative z-[50] mt-[-100px] md:mt-[-120px]">
                        <InteractiveHead />
                    </div>

                    {/* Text Section - Positioned clearly below the dense icon cloud */}
                    <div className="mt-16 md:mt-28 text-center max-w-2xl px-4 relative z-[60]">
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
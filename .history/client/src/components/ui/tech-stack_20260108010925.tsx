import * as React from 'react';
import {
    FloatingIconsHero,
} from '@/components/ui/floating-icons-hero-section';
import { InteractiveHead } from '@/components/ui/interactive-head';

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

const ICONS_LIST = [
    { icon: SiPython, color: "#3776AB" }, { icon: SiCplusplus, color: "#00599C" },
    { icon: SiMysql, color: "#4479A1" }, { icon: SiJavascript, color: "#F7DF1E" },
    { icon: SiC, color: "#A8B9CC" }, { icon: SiDotnet, color: "#512BD4" },
    { icon: SiReact, color: "#61DAFB" }, { icon: SiNodedotjs, color: "#339933" },
    { icon: SiNextdotjs, color: "#000000" }, { icon: SiDjango, color: "#092E20" },
    { icon: SiSpringboot, color: "#6DB33F" }, { icon: SiHtml5, color: "#E34F26" },
    { icon: SiCss3, color: "#1572B6" }, { icon: SiAmazon, color: "#FF9900" },
    { icon: SiGooglecloud, color: "#4285F4" }, { icon: SiPostgresql, color: "#4169E1" },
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

// Updated Constants for the "Halo" effect
const HEAD_CENTER_X = 50; 
const HEAD_CENTER_Y = 35; // Moved up slightly
const HEAD_RADIUS = 7; 
const MIN_GAP_FROM_HEAD = 10; 
const MIN_ICON_SPACING = 5; 
const TEXT_EXCLUSION_Y = 65; // No icons below 65% height in the center

const isValidPosition = (
    x: number, 
    y: number, 
    existingPositions: Array<{ x: number; y: number; size: number }>,
    iconSize: number
): boolean => {
    // 1. Avoid Text Area (The bottom center)
    if (y > TEXT_EXCLUSION_Y && x > 25 && x < 75) return false;

    // 2. Distance from head
    const distFromHead = Math.sqrt(Math.pow(x - HEAD_CENTER_X, 2) + Math.pow(y - HEAD_CENTER_Y, 2));
    if (distFromHead < (HEAD_RADIUS + MIN_GAP_FROM_HEAD)) return false;
    
    // 3. Distance from other icons
    for (const pos of existingPositions) {
        const dist = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
        if (dist < MIN_ICON_SPACING + (iconSize / 20)) return false;
    }
    
    return x > 5 && x < 95 && y > 5 && y < 85;
};

const createCloudClusterPositions = () => {
    const positions: Array<{ x: number; y: number; size: number }> = [];
    
    for (let i = 0; i < ICONS_LIST.length; i++) {
        let attempts = 0;
        let valid = false;
        let x = 0, y = 0;
        const size = i % 2 === 0 ? 70 + Math.random() * 30 : 35 + Math.random() * 15;

        while (!valid && attempts < 500) {
            // Generate angles, but bias them UPWARDS (Math.PI to 2*Math.PI is the top half)
            const angle = Math.random() * Math.PI * 2;
            const distance = HEAD_RADIUS + MIN_GAP_FROM_HEAD + Math.random() * 25;
            
            x = HEAD_CENTER_X + Math.cos(angle) * distance * 1.5; // Wider horizontal
            y = HEAD_CENTER_Y + Math.sin(angle) * distance * 0.8; // Tighter vertical

            if (isValidPosition(x, y, positions, size)) {
                valid = true;
            }
            attempts++;
        }
        positions.push({ x, y, size });
    }
    return positions;
};

const cloudPositions = createCloudClusterPositions();

const demoIcons = ICONS_LIST.map((item, index) => {
    const pos = cloudPositions[index];
    return {
        id: index.toString(),
        icon: item.icon,
        color: item.color,
        size: pos.size,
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

export function TechStack() {
    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero icons={demoIcons} className="text-black py-20">
                <div className="flex flex-col items-center">
                    {/* Head - Higher Z-index to stay on top */}
                    <div className="w-[280px] md:w-[380px] relative z-[30] mt-[-50px]">
                        <InteractiveHead />
                    </div>

                    {/* Text - Clearly separated from the icon cloud */}
                    <div className="mt-20 text-center max-w-2xl px-4 relative z-[40]">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                            My Tech Stack
                        </h2>
                        <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
                            A comprehensive collection of languages, frameworks, and tools<br className="hidden md:block" />
                            I work with to build scalable solutions.
                        </p>
                    </div>
                </div>
            </FloatingIconsHero>
        </div>
    );
}
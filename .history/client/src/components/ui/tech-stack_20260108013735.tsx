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

const HEAD_X = 50; 
const HEAD_Y = 32; 
const TEXT_BOUNDARY_Y = 62;
const MIN_GAP_BETWEEN_ICONS = 6.0; 

const createOptimizedHalo = () => {
    const positions: Array<{ x: number; y: number; size: number }> = [];
    const sizes = ICONS_LIST.map((_, i) => 
        i % 2 === 0 ? 70 + Math.random() * 20 : 35 + Math.random() * 10
    );

    let found = 0;
    let spiralIndex = 18; // Start further out to immediately avoid the head center

    // Increased to 1000 to ensure the right-hand "Pink" area is fully saturated
    while (found < ICONS_LIST.length && spiralIndex < 1000) {
        const angle = spiralIndex * 2.39996; // Precise Golden Angle
        const radius = 1.38 * Math.sqrt(spiralIndex); 
        
        // Stretch horizontally for a wider desk-style halo
        const x = HEAD_X + Math.cos(angle) * radius * 1.75; 
        const y = HEAD_Y + Math.sin(angle) * radius * 0.92;

        const dx = Math.abs(x - HEAD_X);
        const dy = y - HEAD_Y;
        
        // --- KEYHOLE EXCLUSION ZONE (Yellow & Green Fix) ---
        let forbiddenWidth = 12; // Base head/neck buffer
        
        // If we are at shoulder level or below, double the buffer width
        // to prevent icons from hiding behind your green shirt
        if (dy > 2) { 
            forbiddenWidth = 26; 
        }
        
        const isTouchingFigurine = dx < forbiddenWidth && dy < 22 && dy > -18;
        
        const isOverlap = positions.some(p => {
            const dist = Math.sqrt(Math.pow(x - p.x, 2) + Math.pow(y - p.y, 2));
            return dist < MIN_GAP_BETWEEN_ICONS;
        });

        const hitsText = y > TEXT_BOUNDARY_Y;
        const outOfBounds = x < 6 || x > 94 || y < 4;

        if (!isTouchingFigurine && !isOverlap && !hitsText && !outOfBounds) {
            positions.push({ x, y, size: sizes[found] });
            found++;
        }
        
        spiralIndex++;
    }

    return positions;
};

const finalPositions = createOptimizedHalo();

const demoIcons = finalPositions.map((pos, index) => {
    const item = ICONS_LIST[index];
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
            zIndex: 10, // Icons stay low
        }
    };
});

export function TechStack() {
    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black py-12 md:py-20"
            >
                <div className="flex flex-col items-center">
                    {/* The Figurine - Interaction Zone */}
                    <div className="w-[280px] md:w-[400px] relative z-[50] mt-[-60px]">
                        <InteractiveHead />
                    </div>

                    {/* The Content Section */}
                    <div className="mt-28 text-center max-w-2xl px-4 relative z-[60]">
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
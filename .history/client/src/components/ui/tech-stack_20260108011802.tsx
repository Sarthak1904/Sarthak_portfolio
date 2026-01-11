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

// POSITIONAL CONFIGURATION
const HEAD_X = 50; 
const HEAD_Y = 32; 
const TEXT_BOUNDARY_Y = 62; // Icons will not go below this % height
const MIN_GAP_BETWEEN_ICONS = 6.5; // Controls the "Pink" overlapping issue

const createOptimizedHalo = () => {
    const positions: Array<{ x: number; y: number; size: number }> = [];
    
    // 1. Pre-define icon sizes (50/50 split like before)
    const sizes = ICONS_LIST.map((_, i) => 
        i % 2 === 0 ? 70 + Math.random() * 20 : 35 + Math.random() * 10
    );

    // 2. Generate candidate points using a Fermat's Spiral
    // This fills the space from center-outwards evenly
    let found = 0;
    let spiralIndex = 12; // Start a bit away from the dead center of the head

    while (found < ICONS_LIST.length && spiralIndex < 300) {
        // Fermat's Spiral Golden Angle formula
        const angle = spiralIndex * 2.4; 
        const radius = 1.3 * Math.sqrt(spiralIndex); // Scaling factor for density
        
        // Horizontal stretch (1.6) to make it an oval/halo shape
        const x = HEAD_X + Math.cos(angle) * radius * 1.6; 
        const y = HEAD_Y + Math.sin(angle) * radius;

        const size = sizes[found];
        
        // 3. Strict Validation
        const isOverlap = positions.some(p => {
            const dist = Math.sqrt(Math.pow(x - p.x, 2) + Math.pow(y - p.y, 2));
            return dist < MIN_GAP_BETWEEN_ICONS; // Strict distance check
        });

        const isNearHead = Math.abs(x - HEAD_X) < 14 && Math.abs(y - HEAD_Y) < 18;
        const hitsText = y > TEXT_BOUNDARY_Y;
        const outOfBounds = x < 5 || x > 95 || y < 5;

        if (!isOverlap && !isNearHead && !hitsText && !outOfBounds) {
            positions.push({ x, y, size });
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
            zIndex: 10,
        }
    };
});

export function TechStack() {
    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black py-16 md:py-24"
            >
                <div className="flex flex-col items-center">
                    {/* Head - sits in the "hole" created by the spiral logic */}
                    <div className="w-[280px] md:w-[380px] relative z-[30] mt-[-60px]">
                        <InteractiveHead />
                    </div>

                    {/* Text Section */}
                    <div className="mt-28 text-center max-w-2xl px-4 relative z-[40]">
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
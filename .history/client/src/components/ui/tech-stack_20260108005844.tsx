import * as React from 'react';
import {
    FloatingIconsHero,
    type FloatingIconsHeroProps,
} from '@/components/ui/floating-icons-hero-section';
import { InteractiveHead } from '@/components/ui/interactive-head'; // Import the new component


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
    { icon: SiPython, color: "#3776AB" },
    { icon: SiCplusplus, color: "#00599C" },
    { icon: SiMysql, color: "#4479A1" },
    { icon: SiJavascript, color: "#F7DF1E" },
    { icon: SiC, color: "#A8B9CC" },
    { icon: SiDotnet, color: "#512BD4" },
    { icon: SiReact, color: "#61DAFB" },
    { icon: SiNodedotjs, color: "#339933" },
    { icon: SiNextdotjs, color: "#000000" },
    { icon: SiDjango, color: "#092E20" },
    { icon: SiSpringboot, color: "#6DB33F" },
    { icon: SiHtml5, color: "#E34F26" },
    { icon: SiCss3, color: "#1572B6" },
    { icon: SiAmazon, color: "#FF9900" },
    { icon: SiGooglecloud, color: "#4285F4" },
    { icon: SiPostgresql, color: "#4169E1" },
    { icon: SiOracle, color: "#F80000" },
    { icon: SiMongodb, color: "#47A248" },
    { icon: SiApachecassandra, color: "#1287B1" },
    { icon: SiApachekafka, color: "#231F20" },
    { icon: SiRabbitmq, color: "#FF6600" },
    { icon: SiDocker, color: "#2496ED" },
    { icon: SiKubernetes, color: "#326CE5" },
    { icon: SiGit, color: "#F05032" },
    { icon: SiJenkins, color: "#D24939" },
    { icon: SiGraphql, color: "#E10098" },
    { icon: SiPytorch, color: "#EE4C2C" },
    { icon: SiTensorflow, color: "#FF6F00" },
    { icon: SiScikitlearn, color: "#F7931E" },
    { icon: SiPandas, color: "#150458" },
    { icon: SiNumpy, color: "#013243" },
    { icon: SiOpencv, color: "#5C3EE8" },
    { icon: SiKeras, color: "#D00000" },
    { icon: VscAzureDevops, color: "#0078D7" },
    { icon: FaJava, color: "#007396" },
    { icon: FaDatabase, color: "#4479A1" },
];

// Generate positions in a dense cloud-like cluster around the head
// Head is centered horizontally, positioned in upper-middle area
// Icons form a tight cloud cluster around head/shoulders
const HEAD_CENTER_X = 50; // % from left (center)
const HEAD_CENTER_Y = 38; // % from top (upper-middle, where head appears)
const HEAD_RADIUS = 8; // Approximate radius of head in viewport %
const MIN_GAP_FROM_HEAD = 12; // Minimum gap between head edge and icons (ensures NO touching - increased for clear gap)
const MIN_ICON_SPACING = 6; // Minimum spacing between icons to prevent overlap (in % - increased)

// Helper function to check if position is too close to head or other icons
const isValidPosition = (
    x: number, 
    y: number, 
    existingPositions: Array<{ x: number; y: number; size: number }>,
    iconSize: number
): boolean => {
    // Check distance from head center
    // Account for icon radius - convert px to % (assuming ~1920px viewport width)
    // Use more conservative conversion to ensure no touching
    const iconRadiusPercent = (iconSize / 2) / 15; // More conservative conversion
    const distFromHead = Math.sqrt(
        Math.pow(x - HEAD_CENTER_X, 2) + Math.pow(y - HEAD_CENTER_Y, 2)
    );
    // Add extra buffer to ensure clear gap
    const minDistFromHead = HEAD_RADIUS + MIN_GAP_FROM_HEAD + iconRadiusPercent + 1;
    if (distFromHead < minDistFromHead) {
        return false;
    }
    
    // Check distance from other icons (account for both icon sizes)
    for (const pos of existingPositions) {
        const dist = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
        const otherIconRadiusPercent = (pos.size / 2) / 15; // Same conservative conversion
        // Ensure icons don't overlap - add buffer
        const minSpacing = MIN_ICON_SPACING + iconRadiusPercent + otherIconRadiusPercent + 1;
        if (dist < minSpacing) {
            return false;
        }
    }
    
    // Ensure within bounds
    if (x < 5 || x > 95 || y < 5 || y > 75) {
        return false;
    }
    
    return true;
};

// Helper to calculate icon size - 50% large, 50% small
const calculateIconSize = (isLarge: number): number => {
    // isLarge: 0 = large, 1 = small
    if (isLarge === 0) {
        // Large icons: 80-110px
        return 80 + Math.random() * 30;
    } else {
        // Small icons: 35-50px
        return 35 + Math.random() * 15;
    }
};

// Create dense cloud-like cluster matching reference image exactly
const createCloudClusterPositions = (): Array<{ x: number; y: number; size: number }> => {
    const positions: Array<{ x: number; y: number; size: number }> = [];
    const iconSizes: number[] = [];
    
    // Pre-calculate icon sizes for collision detection
    // 50% large, 50% small - ensure exact split
    const halfCount = Math.floor(ICONS_LIST.length / 2);
    const sizeAssignments: boolean[] = [];
    
    // Create array: first half large, second half small
    for (let i = 0; i < ICONS_LIST.length; i++) {
        sizeAssignments.push(i < halfCount);
    }
    
    // Shuffle for random distribution while maintaining 50/50 split
    for (let i = sizeAssignments.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sizeAssignments[i], sizeAssignments[j]] = [sizeAssignments[j], sizeAssignments[i]];
    }
    
    for (let i = 0; i < ICONS_LIST.length; i++) {
        iconSizes.push(calculateIconSize(sizeAssignments[i] ? 0 : 1)); // 0 for large, 1 for small
    }
    
    // Reference shows: dense irregular cloud, icons close to head/shoulders but NOT touching
    // Cluster extends around head (top, sides, slightly around shoulders)
    // Fewer icons below chin, more above and beside head
    // Overall shape is wider than tall
    // IMPORTANT: Icons must have clear gap from head - no touching, no overlapping
    
    for (let i = 0; i < ICONS_LIST.length; i++) {
        let attempts = 0;
        let valid = false;
        let x = 0, y = 0;
        const iconSize = iconSizes[i];
        
        // Try to find a valid position (not touching head, not overlapping other icons)
        while (!valid && attempts < 200) {
            // Distribute around head with organic variation
            const baseAngle = (i / ICONS_LIST.length) * Math.PI * 2;
            const angleVariation = (Math.random() - 0.5) * 1.8; // ±0.9 radians
            const angle = baseAngle + angleVariation;
            
            // Distance: create tight cluster but maintain CLEAR gap from head
            const isClose = Math.random() < 0.8;
            let distance: number;
            
            if (isClose) {
                // Tight cluster - icons close but with CLEAR visible gap (no touching)
                const randomFactor = Math.pow(Math.random(), 0.6);
                distance = HEAD_RADIUS + MIN_GAP_FROM_HEAD + randomFactor * 5; // 10-15% gap from head edge
            } else {
                // Slightly further but still clustered
                distance = HEAD_RADIUS + MIN_GAP_FROM_HEAD + 5 + Math.random() * 6; // 15-21% gap from head edge
            }
            
            // Vertical bias: more icons above/beside head, fewer below
            let verticalBias = 0;
            const sinAngle = Math.sin(angle);
            if (sinAngle < -0.3) {
                // Upper area - allow more spread
                verticalBias = -Math.random() * 2;
            } else if (sinAngle > 0.5) {
                // Lower area - restrict spread (fewer icons below)
                verticalBias = Math.random() * 1;
            } else {
                // Sides - moderate spread
                verticalBias = (Math.random() - 0.5) * 1.5;
            }
            
            // Calculate position with horizontal stretch (wider than tall)
            x = HEAD_CENTER_X + Math.cos(angle) * distance * 1.3; // Wider spread
            y = HEAD_CENTER_Y + Math.sin(angle) * distance * 0.9 + verticalBias; // Tighter vertically
            
            // Check if position is valid
            if (isValidPosition(x, y, positions, iconSize)) {
                valid = true;
            }
            
            attempts++;
        }
        
        // If couldn't find valid position after many attempts, place it further out
        if (!valid) {
            const fallbackAngle = (i / ICONS_LIST.length) * Math.PI * 2;
            const fallbackDistance = HEAD_RADIUS + MIN_GAP_FROM_HEAD + 8 + Math.random() * 5;
            x = HEAD_CENTER_X + Math.cos(fallbackAngle) * fallbackDistance * 1.3;
            y = HEAD_CENTER_Y + Math.sin(fallbackAngle) * fallbackDistance * 0.9;
        }
        
        positions.push({ x, y, size: iconSizes[i] });
    }
    
    return positions;
};

const cloudPositions = createCloudClusterPositions();

// Generate icon positions with dense cloud-like cluster
// Sizes are already calculated in createCloudClusterPositions
const demoIcons = ICONS_LIST.map((item, index) => {
    const pos = cloudPositions[index] || { x: HEAD_CENTER_X, y: HEAD_CENTER_Y, size: 50 };
    const circleSize = pos.size;

    // Full opacity for all icons (reference shows all icons fully visible)
    const opacity = 1.0;

    return {
        id: index.toString(),
        icon: item.icon,
        color: item.color,
        size: circleSize,
        style: {
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            opacity: opacity,
            color: item.color,
            position: 'absolute' as const,
            zIndex: 10 + Math.floor(circleSize / 10), // Icons visible, but head will be above
        }
    };
});

export function TechStack() {
    return (
        <div className="relative w-full overflow-hidden bg-white">
            <FloatingIconsHero
                icons={demoIcons}
                className="text-black py-20 md:py-32"
            >
                <div className="flex flex-col items-center">
                    {/* The Interactive Animation - Head above icons */}
                    <div className="w-[280px] md:w-[380px] relative z-[20]">
                        <InteractiveHead />
                    </div>

                    <div className="mt-12 text-center max-w-2xl px-4 relative z-[25]">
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
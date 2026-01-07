import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import {
    motion,
    useMotionValue,
    useMotionTemplate,
    useAnimationFrame
} from "framer-motion";

const GREETINGS = [
    { text: "Hi, I'm Sarthak Choudhary", lang: "English" },

    { text: "你好，我是 萨尔塔克·乔杜里", lang: "Mandarin (Chinese)" },

    { text: "नमस्ते, मैं सार्थक चौधरी हूँ", lang: "Hindi" },

    { text: "Hola, soy Sarthak Choudhary", lang: "Spanish" },

    { text: "Bonjour, je suis Sarthak Choudhary", lang: "French" },

    { text: "مرحباً، أنا سارثك تشودهاري", lang: "Arabic" },

    { text: "হ্যালো, আমি সার্থক চৌধুরী", lang: "Bengali" },

    { text: "Olá, eu sou Sarthak Choudhary", lang: "Portuguese" },

    { text: "Привет, я Сартхак Чоудхари", lang: "Russian" },

    { text: "ہیلو، میں سارتھک چوہدری ہوں", lang: "Urdu" },

    { text: "Halo, saya Sarthak Choudhary", lang: "Indonesian" },

    { text: "Hallo, ich bin Sarthak Choudhary", lang: "German" },

    { text: "こんにちは、サルタク・チョウダリーです", lang: "Japanese" },

    { text: "Habari, mimi ni Sarthak Choudhary", lang: "Swahili" },

    { text: "नमस्कार, मी सार्थक चौधरी आहे", lang: "Marathi" },

    { text: "హలో, నేను సార్థక్ చౌదరి", lang: "Telugu" },

    { text: "Merhaba, ben Sarthak Choudhary", lang: "Turkish" },

    { text: "வணக்கம், நான் சார்த்தக் சௌதரி", lang: "Tamil" },

    { text: "Xin chào, tôi là Sarthak Choudhary", lang: "Vietnamese" },

    { text: "안녕하세요, 사르탁 초우다리입니다", lang: "Korean" },

    { text: "Ciao, sono Sarthak Choudhary", lang: "Italian" }
]
    ;

export default function InfiniteGrid() {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let timer: NodeJS.Timeout;

        const handleTyping = () => {
            const i = loopNum % GREETINGS.length;
            const fullText = GREETINGS[i].text;

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            // Default typing speeds
            let typeSpeed = isDeleting ? 10 : 30;

            if (!isDeleting && text === fullText) {
                // MATCH FULL SENTENCE
                // STOP CONDITION: If we have cycled through all and are back at English (i===0)
                // loopNum will be GREETINGS.length when we are on the second pass of the first item?
                // loopNum 0 -> Index 0.
                // ...
                // loopNum N -> Index N (Last item).
                // loopNum N+1 -> Index 0 (Back to English).

                if (loopNum >= GREETINGS.length && i === 0) {
                    return; // Stop deletion, stay on English
                }

                typeSpeed = 1000; // Pause at end of sentence
                setIsDeleting(true);
            } else if (isDeleting && text === '') {
                // FINISHED DELETING
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
                typeSpeed = 200; // Pause before typing new
            }

            timer = setTimeout(handleTyping, typeSpeed);
        };

        timer = setTimeout(handleTyping, 150);

        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
    };

    const gridOffsetX = useMotionValue(0);
    const gridOffsetY = useMotionValue(0);

    const speedX = 0.5;
    const speedY = 0.5;

    useAnimationFrame(() => {
        const currentX = gridOffsetX.get();
        const currentY = gridOffsetY.get();
        gridOffsetX.set((currentX + speedX) % 40);
        gridOffsetY.set((currentY + speedY) % 40);
    });

    const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className={cn(
                "relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-background"
            )}
        >
            <div className="absolute inset-0 z-0 opacity-[0.05]">
                <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
            </div>
            <motion.div
                className="absolute inset-0 z-0 opacity-40"
                style={{ maskImage, WebkitMaskImage: maskImage }}
            >
                <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
            </motion.div>

            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute right-[-20%] top-[-20%] w-[40%] h-[40%] rounded-full bg-orange-500/40 dark:bg-orange-600/20 blur-[120px]" />
                <div className="absolute right-[10%] top-[-10%] w-[20%] h-[20%] rounded-full bg-primary/30 blur-[100px]" />
                <div className="absolute left-[-10%] bottom-[-20%] w-[40%] h-[40%] rounded-full bg-blue-500/40 dark:bg-blue-600/20 blur-[120px]" />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto space-y-8 pointer-events-none select-none">
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500 text-white font-medium shadow-lg hover:scale-105 transition-transform duration-300 pointer-events-auto cursor-default min-w-[320px] justify-center h-[48px]">
                    <span className="text-lg">👋</span>
                    <span className="font-mono text-base md:text-lg">
                        {text}
                        <span className="animate-pulse ml-0.5">|</span>
                    </span>
                </div>

                {/* Hero Text */}
                <div className="flex flex-col items-center leading-none space-y-2">
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground drop-shadow-sm uppercase">
                        Software
                    </h1>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground drop-shadow-sm uppercase">
                        Development
                    </h1>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground drop-shadow-sm uppercase">
                        Engineer
                    </h1>
                </div>

                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-100 pointer-events-auto">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="text-sm md:text-base">Actively looking for a full-time/contract position</span>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-4 pointer-events-auto">
                    <Button
                        size="lg"
                        className="px-8 py-6 text-lg font-bold rounded-full shadow-lg hover:shadow-primary/25"
                    >
                        Get in touch
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="px-8 py-6 text-lg font-bold rounded-full border-2"
                    >
                        Resume
                    </Button>
                </div>
            </div>
        </div>
    );
};

const GridPattern = ({ offsetX, offsetY }: { offsetX: any, offsetY: any }) => {
    return (
        <svg className="w-full h-full">
            <defs>
                <motion.pattern
                    id="grid-pattern"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                    x={offsetX}
                    y={offsetY}
                >
                    <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        className="text-muted-foreground"
                    />
                </motion.pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
    );
};

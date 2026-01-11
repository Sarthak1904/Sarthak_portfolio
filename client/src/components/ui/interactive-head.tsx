import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// CONFIGURATION
// Ensure these point to your actual folder in the /public directory
const CONFIG = {
    totalFrames: 40,
    path: '/head-frames/', // Updated to match actual folder in /public
    prefix: 'ezgif-frame-',
    extension: '.webp',
    centerFrame: 21,
    sensitivity: 1.2,
    lerpFactor: 0.1,
};

export function InteractiveHead({ className }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const [isLoading, setIsLoading] = useState(true);

    // We use refs for state to avoid re-renders during the animation loop
    const state = useRef({
        currentFrame: CONFIG.centerFrame,
        targetFrame: CONFIG.centerFrame,
        isHovering: false,
        images: [] as HTMLImageElement[],
        isLoaded: false,
        resetSequenceActive: false,
        resetPhase: 0,
    });

    const reqId = useRef<number>();

    useEffect(() => {
        // --- UTILS ---
        const pad = (num: number) => String(num).padStart(3, '0');
        const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;
        const clamp = (num: number, min: number, max: number) => Math.min(Math.max(num, min), max);

        // --- LOGIC ---
        const handleMove = (normalizedX: number) => {
            if (state.current.resetSequenceActive) return;

            let x = (normalizedX - 0.5) * CONFIG.sensitivity + 0.5;
            x = clamp(x, 0, 1);

            if (x >= 0.5) {
                // RIGHT side -> 21 to 1
                const progress = (x - 0.5) / 0.5;
                state.current.targetFrame = 21 - (progress * (21 - 1));
            } else {
                // LEFT side -> 21 to 29
                const progress = (0.5 - x) / 0.5;
                state.current.targetFrame = 21 + (progress * (29 - 21));
            }
        };

        const initiateReset = () => {
            const current = state.current.currentFrame;
            if (current > 21.5) {
                // Left side return sequence
                state.current.resetSequenceActive = true;
                state.current.resetPhase = 1;
            } else {
                // Right side direct return
                state.current.targetFrame = 21;
                state.current.resetSequenceActive = false;
            }
        };

        // --- ANIMATION LOOP ---
        const loop = () => {
            const s = state.current;

            // Reset Logic
            if (s.resetSequenceActive) {
                if (s.resetPhase === 1) {
                    s.targetFrame = 29;
                    if (Math.abs(s.currentFrame - 29) < 0.5) {
                        s.currentFrame = 30; // Jump gap
                        s.resetPhase = 2;
                    }
                } else if (s.resetPhase === 2) {
                    s.targetFrame = 41; // Pull to end
                    if (s.currentFrame >= 40) {
                        s.currentFrame = 21;
                        s.targetFrame = 21;
                        s.resetSequenceActive = false;
                    }
                }
            }

            // Interpolation
            s.currentFrame = lerp(s.currentFrame, s.targetFrame, CONFIG.lerpFactor);

            // Render
            let frameToRender = Math.round(s.currentFrame);
            if (frameToRender < 1) frameToRender = 1;
            if (frameToRender > 40) frameToRender = 40;

            if (s.images[frameToRender] && imgRef.current) {
                const src = s.images[frameToRender].src;
                if (imgRef.current.src !== src) {
                    imgRef.current.src = src;
                }
            }

            reqId.current = requestAnimationFrame(loop);
        };

        // --- PRELOAD ---
        let loadedCount = 0;
        const total = CONFIG.totalFrames;

        for (let i = 1; i <= total; i++) {
            const img = new Image();
            img.src = `${CONFIG.path}${CONFIG.prefix}${pad(i)}${CONFIG.extension}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === total) {
                    state.current.isLoaded = true;
                    setIsLoading(false);
                    if (imgRef.current) {
                        imgRef.current.src = state.current.images[CONFIG.centerFrame].src;
                    }
                }
            };
            state.current.images[i] = img;
        }

        // --- EVENT LISTENERS ---
        const container = containerRef.current;
        if (!container) return;

        const onMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const normalizedX = 1 - (x / rect.width); // Invert for mirror effect if needed, or keep standard

            state.current.isHovering = true;
            state.current.resetSequenceActive = false;
            handleMove(normalizedX);
        };

        const onMouseLeave = () => {
            state.current.isHovering = false;
            initiateReset();
        };

        const onTouchMove = (e: TouchEvent) => {
            // e.preventDefault(); // Optional based on scroll needs
            const touch = e.touches[0];
            const rect = container.getBoundingClientRect();
            if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
                touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
                const x = touch.clientX - rect.left;
                const normalizedX = x / rect.width;
                state.current.isHovering = true;
                state.current.resetSequenceActive = false;
                handleMove(normalizedX);
            }
        };

        container.addEventListener('mousemove', onMouseMove);
        container.addEventListener('mouseleave', onMouseLeave);
        container.addEventListener('touchmove', onTouchMove, { passive: false });
        container.addEventListener('touchstart', () => { state.current.isHovering = true; }, { passive: false });
        container.addEventListener('touchend', onMouseLeave);

        // Start Loop
        reqId.current = requestAnimationFrame(loop);

        return () => {
            if (reqId.current) cancelAnimationFrame(reqId.current);
            container.removeEventListener('mousemove', onMouseMove);
            container.removeEventListener('mouseleave', onMouseLeave);
            container.removeEventListener('touchmove', onTouchMove);
            container.removeEventListener('touchend', onMouseLeave);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={cn("relative flex items-center justify-center cursor-crosshair select-none", className)}
            style={{ width: '100%', maxWidth: '500px', aspectRatio: '1/1' }}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">
                    Loading...
                </div>
            )}
            {/* The Image */}
            <img
                ref={imgRef}
                alt="Interactive Head"
                className={cn("w-full h-auto pointer-events-none block object-contain transition-opacity duration-500", isLoading ? "opacity-0" : "opacity-100")}
                draggable={false}
            />
        </div>
    );
}
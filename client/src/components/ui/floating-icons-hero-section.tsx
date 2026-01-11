import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/* =========================
   Types
========================= */

export interface IconProps {
    id: number | string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    className?: string;
    style?: React.CSSProperties;
    size?: number;
}

export interface FloatingIconsHeroProps {
    // Make text props optional so we can use children instead
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaHref?: string;
    icons: IconProps[];
    className?: string;
    children?: React.ReactNode; // Add this
}

/* =========================
   Single Floating Icon
========================= */

const Icon = ({
    mouseX,
    mouseY,
    iconData,
    index,
}: {
    mouseX: React.MutableRefObject<number>;
    mouseY: React.MutableRefObject<number>;
    iconData: IconProps;
    index: number;
}) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 20 });
    const springY = useSpring(y, { stiffness: 300, damping: 20 });
    const iconSize = iconData.size ?? 64;

    React.useEffect(() => {
        const handleMouseMove = () => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = mouseX.current - cx;
            const dy = mouseY.current - cy;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const triggerDistance = 150;
            const maxForce = 50;

            if (distance < triggerDistance) {
                const force = (1 - distance / triggerDistance) * maxForce;
                const angle = Math.atan2(dy, dx);
                x.set(-Math.cos(angle) * force);
                y.set(-Math.sin(angle) * force);
            } else {
                x.set(0);
                y.set(0);
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [x, y, mouseX, mouseY]);

    return (
        <motion.div
            ref={ref}
            style={{ x: springX, y: springY, ...iconData.style }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn('absolute flex items-center justify-center', iconData.className)}
        >
            <motion.div
                className="flex items-center justify-center bg-neutral-100/80 backdrop-blur-sm rounded-full shadow-sm border border-neutral-200/50"
                style={{ width: iconSize, height: iconSize }}
                animate={{
                    y: [0, -8, 0, 8, 0],
                    x: [0, 6, 0, -6, 0],
                    rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                    duration: 5 + Math.random() * 5,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                }}
            >
                <iconData.icon
                    style={{ width: iconSize * 0.5, height: iconSize * 0.5, color: iconData.style?.color }}
                />
            </motion.div>
        </motion.div>
    );
};

/* =========================
   Hero Component
========================= */

const FloatingIconsHero = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & FloatingIconsHeroProps
>(({ className, title, subtitle, ctaText, ctaHref, icons, children, ...props }, ref) => {
    const mouseX = React.useRef(0);
    const mouseY = React.useRef(0);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        mouseX.current = event.clientX;
        mouseY.current = event.clientY;
    };

    return (
        <section
            ref={ref}
            onMouseMove={handleMouseMove}
            className={cn(
                'relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-background',
                className
            )}
            {...props}
        >
            {/* Floating Icons - positioned around head, visible */}
            <div className="absolute inset-0 pointer-events-none z-[5]">
                {icons.map((iconData, index) => (
                    <Icon
                        key={iconData.id}
                        mouseX={mouseX}
                        mouseY={mouseY}
                        iconData={iconData}
                        index={index}
                    />
                ))}
            </div>

            {/* Foreground Content - Render Children if present, else default text */}
            <div className="relative z-[10] flex flex-col items-center justify-center px-4 w-full">
                {children ? (
                    children
                ) : (
                    <>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-foreground to-foreground/70 text-transparent bg-clip-text text-center">
                            {title}
                        </h1>
                        <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground font-medium text-center">
                            {subtitle}
                        </p>
                        <div className="mt-10">
                            <Button asChild size="lg" className="px-8 py-6 text-lg font-bold rounded-full shadow-lg hover:shadow-primary/25">
                                <a href={ctaHref}>{ctaText}</a>
                            </Button>
                        </div>
                    </>
                )}
            </div>

            {/* Bottom Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </section>
    );
});

FloatingIconsHero.displayName = 'FloatingIconsHero';

export { FloatingIconsHero };
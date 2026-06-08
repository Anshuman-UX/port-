'use client';

import React from 'react';
import { motion } from 'framer-motion';

type GradientDotsProps = React.ComponentProps<typeof motion.div> & {
	/** Dot size (default: 8) */
	dotSize?: number;
	/** Spacing between dots (default: 10) */
	spacing?: number;
	/** Animation duration (default: 30) */
	duration?: number;
	/** Color cycle duration (default: 6) */
	colorCycleDuration?: number;
	/** Background color (default: 'var(--background)') */
	backgroundColor?: string;
};

export function GradientDots({
	dotSize = 8,
	spacing = 10,
	duration = 45, // Slow down slightly for a highly premium, natural drift
	backgroundColor = 'var(--background)',
	className,
	...props
}: GradientDotsProps) {
	const hexSpacing = spacing * 1.732; // Hexagonal spacing calculation

	return (
		<div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
			<motion.div
				className={`absolute ${className}`}
				style={{
					backgroundColor,
					backgroundImage: `
						radial-gradient(circle at 50% 50%, transparent 1.5px, ${backgroundColor} 0 ${dotSize}px, transparent ${dotSize}px),
						radial-gradient(circle at 50% 50%, transparent 1.5px, ${backgroundColor} 0 ${dotSize}px, transparent ${dotSize}px),
						radial-gradient(circle at 50% 50%, var(--bg-glow-1), transparent 60%),
						radial-gradient(circle at 50% 50%, var(--bg-glow-2), transparent 60%),
						radial-gradient(circle at 50% 50%, var(--bg-glow-3), transparent 60%),
						radial-gradient(ellipse at 50% 50%, var(--bg-glow-4), transparent 60%)
					`,
					backgroundSize: `
						${spacing}px ${hexSpacing}px,
						${spacing}px ${hexSpacing}px,
						200% 200%,
						200% 200%,
						200% 200%,
						200% ${hexSpacing}px
					`,
					backgroundPosition: `
						0px 0px, ${spacing / 2}px ${hexSpacing / 2}px,
						0% 0%,
						0% 0%,
						0% 0px
					`,
					// Make container 12% larger than viewport to support GPU-accelerated drift translation without revealing edges
					width: "112%",
					height: "112%",
					top: "-6%",
					left: "-6%",
					willChange: "transform",
				}}
				animate={{
					// Using translate3d via Framer Motion x/y offloads drift animation completely to the GPU, preventing CPU repaints!
					x: ["-3%", "3%", "-3%"],
					y: ["-3%", "1%", "-3%"],
				}}
				transition={{
					x: {
						duration: duration,
						ease: 'easeInOut',
						repeat: Number.POSITIVE_INFINITY,
					},
					y: {
						duration: duration * 0.85,
						ease: 'easeInOut',
						repeat: Number.POSITIVE_INFINITY,
					},
				}}
				{...props}
			/>
		</div>
	);
}

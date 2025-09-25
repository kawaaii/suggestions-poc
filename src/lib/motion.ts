/**
 * This file contains the motion/react properties for the animations
 */

import type { MotionProps, Transition } from "motion/react";

export const MESSAGE_TRANSITION: MotionProps = {
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: 25 },
	initial: { opacity: 0, y: 25 },
	transition: { damping: 20, stiffness: 110, type: "spring" },
};

export const TRANSITION_SUGGESTIONS: Transition = {
	duration: 0.25,
	type: "spring",
	bounce: 0,
};

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { TRANSITION_SUGGESTIONS } from "../lib/motion";
import { SUGGESTIONS as SUGGESTIONS_CONFIG } from "../store/suggestion";
import { PromptSuggestion } from "./ui/prompt-suggestion";

type SuggestionsProps = {
	onValueChange: (value: string) => void;
	onSuggestion: (suggestion: string) => void;
	value?: string;
};

const MotionPromptSuggestion = motion.create(PromptSuggestion);

const SuggestionsList = ({
	activeCategoryData,
	handleSuggestionClick,
}: {
	activeCategoryData: {
		label: string;
		items: string[];
		highlight?: string;
	};
	handleSuggestionClick: (suggestion: string) => void;
}) => (
	<motion.div
		animate="animate"
		className="flex w-full flex-col space-y-1 px-2"
		initial="initial"
		key={activeCategoryData.label}
		transition={TRANSITION_SUGGESTIONS}
		variants={{
			initial: { opacity: 0, y: 10, filter: "blur(4px)" },
			animate: { opacity: 1, y: 0, filter: "blur(0px)" },
			exit: {
				opacity: 0,
				y: -10,
				filter: "blur(4px)",
			},
		}}
	>
		{activeCategoryData.items.map((suggestion: string, index: number) => (
			<MotionPromptSuggestion
				animate="animate"
				className="block h-full text-left"
				highlight={activeCategoryData.highlight}
				initial="initial"
				key={`${activeCategoryData.label}-${suggestion}-${index}`}
				onClick={() => handleSuggestionClick(suggestion)}
				transition={{
					...TRANSITION_SUGGESTIONS,
					// biome-ignore lint/style/noMagicNumbers: "ignore"
					delay: index * 0.05,
				}}
				type="button"
				variants={{
					initial: { opacity: 0, y: -10 },
					animate: { opacity: 1, y: 0 },
				}}
			>
				{suggestion}
			</MotionPromptSuggestion>
		))}
	</motion.div>
);

const SuggestionsGrid = ({
	handleCategoryClick,
}: {
	handleCategoryClick: (suggestion: { label: string; prompt: string }) => void;
}) => (
	<motion.div
		animate="animate"
		className="flex w-full max-w-full flex-nowrap justify-start gap-2 overflow-x-auto px-2 md:mx-auto md:max-w-2xl md:flex-wrap md:justify-center md:pl-0"
		initial="initial"
		key="suggestions-grid"
		style={{
			scrollbarWidth: "none",
		}}
		transition={TRANSITION_SUGGESTIONS}
		variants={{
			initial: { opacity: 0, y: 10, filter: "blur(4px)" },
			animate: { opacity: 1, y: 0, filter: "blur(0px)" },
		}}
	>
		{SUGGESTIONS_CONFIG.map((suggestion, index) => (
			<MotionPromptSuggestion
				animate="animate"
				className="capitalize"
				initial="initial"
				key={suggestion.label}
				onClick={() => handleCategoryClick(suggestion)}
				transition={{
					...TRANSITION_SUGGESTIONS,
					// biome-ignore lint/style/noMagicNumbers: "ignore"
					delay: index * 0.02,
				}}
				variants={{
					initial: { opacity: 0, scale: 0.8 },
					animate: { opacity: 1, scale: 1 },
				}}
			>
				<suggestion.icon className="size-4" />
				{suggestion.label}
			</MotionPromptSuggestion>
		))}
	</motion.div>
);

export const Suggestions = ({
	onValueChange,
	onSuggestion,
	value,
}: SuggestionsProps) => {
	const [activeCategory, setActiveCategory] = useState<string | null>(null);

	const activeCategoryData = SUGGESTIONS_CONFIG.find(
		(group) => group.label === activeCategory,
	);

	const showCategorySuggestions =
		activeCategoryData && activeCategoryData.items.length > 0;

	const handleSuggestionClick = useCallback(
		(suggestion: string) => {
			setActiveCategory(null);
			onSuggestion(suggestion);
			onValueChange("");
		},
		[onSuggestion, onValueChange],
	);

	const handleCategoryClick = useCallback(
		(suggestion: { label: string; prompt: string }) => {
			setActiveCategory(suggestion.label);
			onValueChange(suggestion.prompt);
		},
		[onValueChange],
	);

	useEffect(() => {
		if (!value && activeCategory !== null) {
			setActiveCategory(null);
		}
	}, [value, activeCategory]);

	return (
		<AnimatePresence mode="wait">
			{showCategorySuggestions && activeCategoryData ? (
				<SuggestionsList
					activeCategoryData={activeCategoryData}
					handleSuggestionClick={handleSuggestionClick}
				/>
			) : (
				<SuggestionsGrid handleCategoryClick={handleCategoryClick} />
			)}
		</AnimatePresence>
	);
};

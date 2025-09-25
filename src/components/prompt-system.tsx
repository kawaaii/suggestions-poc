import { AnimatePresence } from "motion/react";
import { memo } from "react";
import { Suggestions } from "./suggestion";

type PromptSystemProps = {
	onValueChange: (value: string) => void;
	onSuggestion: (suggestion: string) => void;
	value: string;
};

export const PromptSystem = memo(function ShowPromptSystem({
	onValueChange,
	onSuggestion,
	value,
}: PromptSystemProps) {
	return (
		<AnimatePresence mode="popLayout">
			<Suggestions
				onSuggestion={onSuggestion}
				onValueChange={onValueChange}
				value={value}
			/>
		</AnimatePresence>
	);
});

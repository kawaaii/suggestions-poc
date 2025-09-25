import { div } from "motion/react-m";
import "./App.css";
import { useState } from "react";
import { PromptSystem } from "./components/prompt-system";

function App() {
	const [prompt, setPrompt] = useState("");

	const handleSubmit = (suggestion: string) => {
		setPrompt(suggestion);
	};

	return (
		<div className="flex flex-col gap-12">
			<input value={prompt} onChange={(e) => setPrompt(e.target.value)} />

			<PromptSystem
				onSuggestion={handleSubmit}
				onValueChange={handleSubmit}
				value={prompt}
			/>
		</div>
	);
}

export default App;

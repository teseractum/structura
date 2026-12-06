import { definePreview } from "@storybook/sveltekit";

import "@teseractum/structura/styles.css";

export default definePreview({
	addons: [],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
});

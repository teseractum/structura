import { dirname } from "path";
import { fileURLToPath } from "url";

import { defineMain } from "@storybook/sveltekit/node";

/**
 * This function is used to resolve the absolute path of a package. It is needed in projects that
 * are set up within a monorepo.
 */
function getAbsolutePath(value: string) {
	return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

export default defineMain({
	stories: ["../src/**/*.stories.@(js|ts|svelte)"],
	addons: [
		getAbsolutePath("@chromatic-com/storybook"),
		getAbsolutePath("@storybook/addon-vitest"),
		getAbsolutePath("@storybook/addon-a11y"),
		getAbsolutePath("@storybook/addon-docs"),
	],
	framework: getAbsolutePath("@storybook/sveltekit"),
});

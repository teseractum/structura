import { outputReferencesTransformed } from "./hooks.js";

/** @type {import("style-dictionary/types").Config} */
export default {
	source: ["src/tokens/**/*.json"],
	log: {
		verbosity: "verbose",
	},
	platforms: {
		css: {
			transformGroup: "css",
			buildPath: "dist/css/",
			transforms: ["css/light-dark"],
			files: [
				{
					destination: "tokens.css",
					format: "css/light-dark",
					options: {
						outputReferences: outputReferencesTransformed,
					},
				},
			],
		},
	},
};

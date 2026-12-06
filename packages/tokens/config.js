/** @type {import("style-dictionary/types").Config} */
export default {
	source: ["src/tokens/**/*.json"],
	platforms: {
		css: {
			transformGroup: "css",
			buildPath: "dist/css/",
			files: [
				{
					destination: "tokens.css",
					format: "css/variables",
				},
			],
		},
	},
};

import StyleDictionary from "style-dictionary";
import { propertyFormatNames } from "style-dictionary/enums";
import { isColor, fileHeader, createPropertyFormatter } from "style-dictionary/utils";

function cssVar(tokenName) {
	let varName = tokenName.slice(1, -1).split(".").join("-");
	return `var(--${varName})`;
}

StyleDictionary.registerTransform({
	name: "css/light-dark",
	filter: (token, options) => isColor(token, options) && token.$valueDark,
	transitive: true,
	type: "value",
	transform: (token) => {
		const value = cssVar(token.original.$value);
		const darkValue = cssVar(token.original.$valueDark);
		return `light-dark(${value}, ${darkValue})`;
	},
});

StyleDictionary.registerFormat({
	name: "css/light-dark",
	format: async ({ dictionary, file, options: { outputReferences, usesDtcg } }) => {
		const header = await fileHeader({ file });

		dictionary.allTokens
			.filter((token) => token.$valueDark !== undefined)
			.forEach((token) => {
				token.value = `light-dark ${token.value}`;
			});

		const formatProperty = createPropertyFormatter({
			outputReferences,
			dictionary,
			format: propertyFormatNames.css,
			usesDtcg,
			formatting: {
				indentation: "\t",
			},
		});

		return (
			header +
			":root {\n\tcolor-scheme: light dark;\n\n" +
			dictionary.allTokens.map(formatProperty).join("\n") +
			"\n}"
		);
	},
});

export function outputReferencesTransformed({ $valueDark }) {
	return $valueDark == undefined;
}

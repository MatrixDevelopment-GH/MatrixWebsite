/** @type {import("tailwindcss").Config} */
module.exports = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				mtxLightGray: "#2F3136",
				mtxGray: "#1A1A1A",
				mtxDarkGray: "#141414",
				mtxBlue: "#2B3BB5",
				mtxLightBlue: "#1D4ED8",
				mtxWhite: "#FFFFFF",

				widgetBlue: "#5865f2",
				header: "#6666FF",
			},
			fontFamily: {
				acquire: ["Acquire"],
				segoe: ["Segoe UI Bold"],
				myriad: ["Myriad Pro Regular"],
			},
		},
	},
	plugins: [],
};

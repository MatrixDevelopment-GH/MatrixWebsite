module.exports = {
    purge: [
        "./pages/**/*.js",
        "./components/**/*.js"
    ],
    darkMode: "class",
    theme: {
        colors: {
            darkGrey: "#2C2C2C",
            lightGrey: "#3D3D3D",
            darkBlue: "#33C5FF",
            mediumBlue: "#33CCFF",
            lightBlue: "#70E0FF"
        },
        fontFamily: {
            sans: ["Acquire", "sans-serif"]
        },
        extend: {
            spacing: {
                "128": "32rem",
                "144": "36rem",
            },
            borderRadius: {
                "4xl": "2rem",
            }
        }
    },
    variants: {
        extend: {}
    },
    plugins: []
}

import { CSSProperties } from "react";
import { NextComponent } from "../../types/main";

type PatternProps = {
    className?: string;
    style?: CSSProperties;
};

export const Pattern: NextComponent<PatternProps> = ({ className, style }: PatternProps): JSX.Element => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 500.57 500.54"
            className={className}
            style={style}
        >
            <g id="a" />
            <g id="b">
                <g id="c">
                    <rect
                        x="120.92"
                        y="121.06"
                        width="257.97"
                        height="257.97"
                        rx="22.57"
                        ry="22.57"
                        style={{ fill: "#191519" }}
                    />
                    <image
                        transform="translate(169.34 170.98) scale(.88 .95)"
                        xlinkHref="data:image/png;base64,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"
                    />
                    <g>
                        <g>
                            <rect
                                x="145.77"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="174.52"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="202.05"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="227.46"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="251.67"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="276.48"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="302.49"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="326.7"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="350.22"
                                y="379.02"
                                width="5.45"
                                height="37.91"
                                style={{ fill: "#191519" }}
                            />
                        </g>
                        <g>
                            <line
                                x1="148.5"
                                y1="416.94"
                                x2="148.5"
                                y2="444.93"
                                style={{
                                    fill: "#191519",
                                    stroke: "#231f20",
                                    strokeMiterlimit: 10
                                }}
                            />
                            <line
                                x1="148.5"
                                y1="444.93"
                                x2="135.49"
                                y2="460.32"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="135.49"
                                y1="460.32"
                                x2="135.49"
                                y2="475.15"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="177.24"
                                y1="416.94"
                                x2="177.24"
                                y2="435.04"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="177.24"
                                y1="435.04"
                                x2="171.75"
                                y2="452.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="171.75"
                                y1="452.62"
                                x2="171.75"
                                y2="467.73"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="171.75"
                                y1="467.73"
                                x2="162.41"
                                y2="482.29"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="162.41"
                                y1="482.29"
                                x2="162.41"
                                y2="489.44"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="204.77"
                                y1="416.94"
                                x2="204.77"
                                y2="430.93"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="188.33"
                                y1="452.62"
                                x2="204.77"
                                y2="430.93"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="188.33"
                                y1="452.62"
                                x2="188.33"
                                y2="469.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="188.33"
                                y1="469.74"
                                x2="177.24"
                                y2="476.47"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="177.24"
                                y1="476.47"
                                x2="177.24"
                                y2="493.28"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="230.19"
                                y1="416.94"
                                x2="230.19"
                                y2="430.93"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="216.15"
                                y1="450.18"
                                x2="230.19"
                                y2="430.93"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="216.15"
                                y1="450.18"
                                x2="216.15"
                                y2="462.71"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="216.15"
                                y1="462.71"
                                x2="209.12"
                                y2="469.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="209.12"
                                y1="469.74"
                                x2="209.12"
                                y2="485.87"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="254.39"
                                y1="416.94"
                                x2="254.39"
                                y2="450.18"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="242.75"
                                y1="469.74"
                                x2="254.39"
                                y2="450.18"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="242.45"
                                y1="480.75"
                                x2="242.75"
                                y2="469.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="279.2"
                                y1="416.94"
                                x2="279.2"
                                y2="436.72"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="289.53"
                                y1="462.71"
                                x2="279.2"
                                y2="436.72"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="289.53"
                                y1="462.71"
                                x2="289.53"
                                y2="482.29"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="305.22"
                                y1="416.94"
                                x2="305.22"
                                y2="438.86"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="297.48"
                                y1="449.72"
                                x2="305.22"
                                y2="438.86"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="297.48"
                                y1="449.72"
                                x2="297.48"
                                y2="464.85"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="297.48"
                                y1="464.85"
                                x2="312.76"
                                y2="480.14"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="312.76"
                                y1="480.14"
                                x2="312.76"
                                y2="489.44"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="329.42"
                                y1="416.94"
                                x2="338.14"
                                y2="435.04"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="338.14"
                                y1="435.04"
                                x2="338.14"
                                y2="452.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="338.14"
                                y1="452.62"
                                x2="330.47"
                                y2="469.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="330.47"
                                y1="469.74"
                                x2="330.47"
                                y2="489.44"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="352.94"
                                y1="416.94"
                                x2="352.94"
                                y2="440.55"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="352.94"
                                y1="440.55"
                                x2="365.35"
                                y2="457.28"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="365.35"
                                y1="457.28"
                                x2="365.04"
                                y2="477.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="135.49"
                                cy="482.29"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="135.49"
                                cy="482.29"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="162.41"
                                cy="494.74"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="177.24"
                                cy="494.98"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="209.12"
                                cy="490.59"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="242.6"
                                cy="487.82"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="242.6"
                                cy="487.82"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="289.53"
                                cy="487.69"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="312.65"
                                cy="491.99"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="332.14"
                                cy="494.74"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="364.98"
                                cy="482.29"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <line
                                x1="148.5"
                                y1="416.94"
                                x2="108.69"
                                y2="438.86"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="108.69"
                                y1="438.86"
                                x2="108.69"
                                y2="462.71"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="108.69"
                                y1="462.71"
                                x2="101.96"
                                y2="480.14"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="100.17"
                                cy="484.79"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="157.11"
                                y1="435.04"
                                x2="148.5"
                                y2="416.94"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="157.11"
                                y1="435.04"
                                x2="157.11"
                                y2="466.23"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="279.2"
                                y1="416.94"
                                x2="265.99"
                                y2="456.44"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="265.99"
                                y1="456.44"
                                x2="265.99"
                                y2="479.59"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="230.19"
                                y1="416.94"
                                x2="240.31"
                                y2="441.78"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="240.31"
                                y1="441.78"
                                x2="240.31"
                                y2="448.92"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="352.94"
                                y1="416.94"
                                x2="374.68"
                                y2="445.35"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="374.68"
                                y1="445.35"
                                x2="395.77"
                                y2="444.93"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="395.77"
                                y1="444.93"
                                x2="407.24"
                                y2="476.47"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="157.11"
                                cy="470.62"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="240.31"
                                cy="452.62"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="265.99"
                                cy="482.29"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="407.17"
                                cy="483.73"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="407.17"
                                cy="483.73"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                        </g>
                    </g>
                    <g>
                        <g>
                            <rect
                                x="395.28"
                                y="339.29"
                                width="5.45"
                                height="37.91"
                                transform="translate(39.77 756.25) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="310.54"
                                width="5.45"
                                height="37.91"
                                transform="translate(68.51 727.51) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="283.01"
                                width="5.45"
                                height="37.91"
                                transform="translate(96.04 699.98) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="257.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(121.45 674.56) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="233.39"
                                width="5.45"
                                height="37.91"
                                transform="translate(145.66 650.36) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="208.58"
                                width="5.45"
                                height="37.91"
                                transform="translate(170.47 625.55) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="182.57"
                                width="5.45"
                                height="37.91"
                                transform="translate(196.49 599.53) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="158.36"
                                width="5.45"
                                height="37.91"
                                transform="translate(220.69 575.33) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="395.28"
                                y="134.84"
                                width="5.45"
                                height="37.91"
                                transform="translate(244.21 551.81) rotate(-90)"
                                style={{ fill: "#191519" }}
                            />
                        </g>
                        <g>
                            <line
                                x1="416.96"
                                y1="358.24"
                                x2="444.96"
                                y2="358.24"
                                style={{
                                    fill: "#191519",
                                    stroke: "#231f20",
                                    strokeMiterlimit: 10
                                }}
                            />
                            <line
                                x1="444.96"
                                y1="358.24"
                                x2="460.34"
                                y2="371.25"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="460.34"
                                y1="371.25"
                                x2="475.18"
                                y2="371.25"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="329.5"
                                x2="435.07"
                                y2="329.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="435.07"
                                y1="329.5"
                                x2="452.65"
                                y2="334.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="452.65"
                                y1="334.99"
                                x2="467.76"
                                y2="334.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="467.76"
                                y1="334.99"
                                x2="482.32"
                                y2="344.33"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="482.32"
                                y1="344.33"
                                x2="489.46"
                                y2="344.33"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="301.97"
                                x2="430.96"
                                y2="301.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="452.65"
                                y1="318.41"
                                x2="430.96"
                                y2="301.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="452.65"
                                y1="318.41"
                                x2="469.77"
                                y2="318.41"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="469.77"
                                y1="318.41"
                                x2="476.49"
                                y2="329.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="476.49"
                                y1="329.5"
                                x2="493.31"
                                y2="329.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="276.55"
                                x2="430.96"
                                y2="276.55"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="450.2"
                                y1="290.59"
                                x2="430.96"
                                y2="276.55"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="450.2"
                                y1="290.59"
                                x2="462.74"
                                y2="290.59"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="462.74"
                                y1="290.59"
                                x2="469.77"
                                y2="297.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="469.77"
                                y1="297.62"
                                x2="485.89"
                                y2="297.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="252.35"
                                x2="450.2"
                                y2="252.35"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="469.77"
                                y1="263.99"
                                x2="450.2"
                                y2="252.35"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="480.78"
                                y1="264.29"
                                x2="469.77"
                                y2="263.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="227.54"
                                x2="436.75"
                                y2="227.54"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="462.74"
                                y1="217.21"
                                x2="436.75"
                                y2="227.54"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="462.74"
                                y1="217.21"
                                x2="482.32"
                                y2="217.21"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="201.52"
                                x2="438.89"
                                y2="201.52"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="449.74"
                                y1="209.26"
                                x2="438.89"
                                y2="201.52"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="449.74"
                                y1="209.26"
                                x2="464.88"
                                y2="209.26"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="464.88"
                                y1="209.26"
                                x2="480.16"
                                y2="193.98"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="480.16"
                                y1="193.98"
                                x2="489.46"
                                y2="193.98"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="177.32"
                                x2="435.07"
                                y2="168.6"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="435.07"
                                y1="168.6"
                                x2="452.65"
                                y2="168.6"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="452.65"
                                y1="168.6"
                                x2="469.77"
                                y2="176.27"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="469.77"
                                y1="176.27"
                                x2="489.46"
                                y2="176.27"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="153.8"
                                x2="440.58"
                                y2="153.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="440.58"
                                y1="153.8"
                                x2="457.31"
                                y2="141.39"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="457.31"
                                y1="141.39"
                                x2="477.83"
                                y2="141.69"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="482.32"
                                cy="371.25"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="482.32"
                                cy="371.25"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="494.77"
                                cy="344.33"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="495.01"
                                cy="329.5"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="490.61"
                                cy="297.62"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="487.85"
                                cy="264.14"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="487.85"
                                cy="264.14"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="487.72"
                                cy="217.21"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="492.02"
                                cy="194.09"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="494.77"
                                cy="174.59"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="482.32"
                                cy="141.76"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <line
                                x1="416.96"
                                y1="358.24"
                                x2="438.89"
                                y2="398.05"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="438.89"
                                y1="398.05"
                                x2="462.74"
                                y2="398.05"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="462.74"
                                y1="398.05"
                                x2="480.16"
                                y2="404.77"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="484.81"
                                cy="406.57"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="435.07"
                                y1="349.63"
                                x2="416.96"
                                y2="358.24"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="435.07"
                                y1="349.63"
                                x2="466.25"
                                y2="349.63"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="227.54"
                                x2="456.47"
                                y2="240.75"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="456.47"
                                y1="240.75"
                                x2="479.62"
                                y2="240.75"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="276.55"
                                x2="441.81"
                                y2="266.43"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="441.81"
                                y1="266.43"
                                x2="448.95"
                                y2="266.43"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="416.96"
                                y1="153.8"
                                x2="445.38"
                                y2="132.06"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="445.38"
                                y1="132.06"
                                x2="444.96"
                                y2="110.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="444.96"
                                y1="110.97"
                                x2="476.49"
                                y2="99.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="470.65"
                                cy="349.63"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="452.65"
                                cy="266.43"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="482.32"
                                cy="240.75"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="483.76"
                                cy="99.57"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="483.76"
                                cy="99.57"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                        </g>
                    </g>
                    <g>
                        <g>
                            <rect
                                x="350.22"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(705.88 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="321.47"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(648.4 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="293.94"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(593.33 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="268.53"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(542.5 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="244.33"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(494.1 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="219.52"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(444.48 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="193.5"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(392.44 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="169.29"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(344.03 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="145.77"
                                y="83.6"
                                width="5.45"
                                height="37.91"
                                transform="translate(296.99 205.12) rotate(180)"
                                style={{ fill: "#191519" }}
                            />
                        </g>
                        <g>
                            <line
                                x1="352.94"
                                y1="83.6"
                                x2="352.94"
                                y2="55.61"
                                style={{
                                    fill: "#191519",
                                    stroke: "#231f20",
                                    strokeMiterlimit: 10
                                }}
                            />
                            <line
                                x1="352.94"
                                y1="55.61"
                                x2="365.95"
                                y2="40.23"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="365.95"
                                y1="40.23"
                                x2="365.95"
                                y2="25.39"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="324.2"
                                y1="83.6"
                                x2="324.2"
                                y2="65.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="324.2"
                                y1="65.5"
                                x2="329.69"
                                y2="47.92"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="329.69"
                                y1="47.92"
                                x2="329.69"
                                y2="32.81"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="329.69"
                                y1="32.81"
                                x2="339.03"
                                y2="18.25"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="339.03"
                                y1="18.25"
                                x2="339.03"
                                y2="11.1"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="296.67"
                                y1="83.6"
                                x2="296.67"
                                y2="69.61"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="313.11"
                                y1="47.92"
                                x2="296.67"
                                y2="69.61"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="313.11"
                                y1="47.92"
                                x2="313.11"
                                y2="30.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="313.11"
                                y1="30.8"
                                x2="324.2"
                                y2="24.07"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="324.2"
                                y1="24.07"
                                x2="324.2"
                                y2="7.26"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="271.25"
                                y1="83.6"
                                x2="271.25"
                                y2="69.61"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="285.28"
                                y1="50.37"
                                x2="271.25"
                                y2="69.61"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="285.28"
                                y1="50.37"
                                x2="285.28"
                                y2="37.83"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="285.28"
                                y1="37.83"
                                x2="292.32"
                                y2="30.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="292.32"
                                y1="30.8"
                                x2="292.32"
                                y2="14.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="247.05"
                                y1="83.6"
                                x2="247.05"
                                y2="50.37"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="258.69"
                                y1="30.8"
                                x2="247.05"
                                y2="50.37"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="258.99"
                                y1="19.79"
                                x2="258.69"
                                y2="30.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="222.24"
                                y1="83.6"
                                x2="222.24"
                                y2="63.82"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="211.91"
                                y1="37.83"
                                x2="222.24"
                                y2="63.82"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="211.91"
                                y1="37.83"
                                x2="211.91"
                                y2="18.25"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="196.22"
                                y1="83.6"
                                x2="196.22"
                                y2="61.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="203.96"
                                y1="50.82"
                                x2="196.22"
                                y2="61.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="203.96"
                                y1="50.82"
                                x2="203.96"
                                y2="35.69"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="203.96"
                                y1="35.69"
                                x2="188.67"
                                y2="20.4"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="188.67"
                                y1="20.4"
                                x2="188.67"
                                y2="11.1"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="172.02"
                                y1="83.6"
                                x2="163.3"
                                y2="65.5"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="163.3"
                                y1="65.5"
                                x2="163.3"
                                y2="47.92"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="163.3"
                                y1="47.92"
                                x2="170.97"
                                y2="30.8"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="170.97"
                                y1="30.8"
                                x2="170.97"
                                y2="11.1"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="148.5"
                                y1="83.6"
                                x2="148.5"
                                y2="59.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="148.5"
                                y1="59.99"
                                x2="136.09"
                                y2="43.26"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="136.09"
                                y1="43.26"
                                x2="136.39"
                                y2="22.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="365.95"
                                cy="18.25"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="365.95"
                                cy="18.25"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="339.03"
                                cy="5.8"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="324.2" cy="5.56" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="292.32"
                                cy="9.96"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="258.84"
                                cy="12.72"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="258.84"
                                cy="12.72"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="211.91"
                                cy="12.85"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="188.79" cy="8.55" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="169.29"
                                cy="5.8"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="136.46"
                                cy="18.25"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <line
                                x1="352.94"
                                y1="83.6"
                                x2="392.75"
                                y2="61.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="392.75"
                                y1="61.68"
                                x2="392.75"
                                y2="37.83"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="392.75"
                                y1="37.83"
                                x2="399.47"
                                y2="20.4"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="401.27"
                                cy="15.75"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="344.33"
                                y1="65.5"
                                x2="352.94"
                                y2="83.6"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="344.33"
                                y1="65.5"
                                x2="344.33"
                                y2="34.32"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="222.24"
                                y1="83.6"
                                x2="235.45"
                                y2="44.1"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="235.45"
                                y1="44.1"
                                x2="235.45"
                                y2="20.95"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="271.25"
                                y1="83.6"
                                x2="261.13"
                                y2="58.76"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="261.13"
                                y1="58.76"
                                x2="261.13"
                                y2="51.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="148.5"
                                y1="83.6"
                                x2="126.76"
                                y2="55.19"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="126.76"
                                y1="55.19"
                                x2="105.67"
                                y2="55.61"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="105.67"
                                y1="55.61"
                                x2="94.2"
                                y2="24.07"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="344.33"
                                cy="29.92"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="261.13"
                                cy="47.92"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="235.45"
                                cy="18.25"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="94.27"
                                cy="16.81"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="94.27" cy="16.81" r="4.4" style={{ fill: "#231f20" }} />
                        </g>
                    </g>
                    <g>
                        <g>
                            <rect
                                x="99.84"
                                y="129.76"
                                width="5.45"
                                height="37.91"
                                transform="translate(251.27 46.15) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="158.5"
                                width="5.45"
                                height="37.91"
                                transform="translate(280.01 74.89) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="186.03"
                                width="5.45"
                                height="37.91"
                                transform="translate(307.55 102.43) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="211.44"
                                width="5.45"
                                height="37.91"
                                transform="translate(332.96 127.84) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="235.65"
                                width="5.45"
                                height="37.91"
                                transform="translate(357.16 152.04) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="260.46"
                                width="5.45"
                                height="37.91"
                                transform="translate(381.97 176.85) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="286.48"
                                width="5.45"
                                height="37.91"
                                transform="translate(407.99 202.87) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="310.68"
                                width="5.45"
                                height="37.91"
                                transform="translate(432.2 227.08) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                            <rect
                                x="99.84"
                                y="334.2"
                                width="5.45"
                                height="37.91"
                                transform="translate(455.72 250.6) rotate(90)"
                                style={{ fill: "#191519" }}
                            />
                        </g>
                        <g>
                            <line
                                x1="83.6"
                                y1="148.71"
                                x2="55.61"
                                y2="148.71"
                                style={{
                                    fill: "#191519",
                                    stroke: "#231f20",
                                    strokeMiterlimit: 10
                                }}
                            />
                            <line
                                x1="55.61"
                                y1="148.71"
                                x2="40.23"
                                y2="135.7"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="40.23"
                                y1="135.7"
                                x2="25.39"
                                y2="135.7"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="177.45"
                                x2="65.5"
                                y2="177.45"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="65.5"
                                y1="177.45"
                                x2="47.92"
                                y2="171.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="47.92"
                                y1="171.97"
                                x2="32.81"
                                y2="171.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="32.81"
                                y1="171.97"
                                x2="18.25"
                                y2="162.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="18.25"
                                y1="162.62"
                                x2="11.1"
                                y2="162.62"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="204.99"
                                x2="69.61"
                                y2="204.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="47.92"
                                y1="188.55"
                                x2="69.61"
                                y2="204.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="47.92"
                                y1="188.55"
                                x2="30.8"
                                y2="188.55"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="30.8"
                                y1="188.55"
                                x2="24.07"
                                y2="177.45"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="24.07"
                                y1="177.45"
                                x2="7.26"
                                y2="177.45"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="230.4"
                                x2="69.61"
                                y2="230.4"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="50.37"
                                y1="216.37"
                                x2="69.61"
                                y2="230.4"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="50.37"
                                y1="216.37"
                                x2="37.83"
                                y2="216.37"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="37.83"
                                y1="216.37"
                                x2="30.8"
                                y2="209.34"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="30.8"
                                y1="209.34"
                                x2="14.68"
                                y2="209.34"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="254.6"
                                x2="50.37"
                                y2="254.6"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="30.8"
                                y1="242.97"
                                x2="50.37"
                                y2="254.6"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="19.79"
                                y1="242.66"
                                x2="30.8"
                                y2="242.97"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="279.41"
                                x2="63.82"
                                y2="279.41"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="37.83"
                                y1="289.74"
                                x2="63.82"
                                y2="279.41"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="37.83"
                                y1="289.74"
                                x2="18.25"
                                y2="289.74"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="305.43"
                                x2="61.68"
                                y2="305.43"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="50.82"
                                y1="297.69"
                                x2="61.68"
                                y2="305.43"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="50.82"
                                y1="297.69"
                                x2="35.69"
                                y2="297.69"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="35.69"
                                y1="297.69"
                                x2="20.4"
                                y2="312.98"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="20.4"
                                y1="312.98"
                                x2="11.1"
                                y2="312.98"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="329.64"
                                x2="65.5"
                                y2="338.35"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="65.5"
                                y1="338.35"
                                x2="47.92"
                                y2="338.35"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="47.92"
                                y1="338.35"
                                x2="30.8"
                                y2="330.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="30.8"
                                y1="330.68"
                                x2="11.1"
                                y2="330.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="353.16"
                                x2="59.99"
                                y2="353.16"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="59.99"
                                y1="353.16"
                                x2="43.26"
                                y2="365.56"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="43.26"
                                y1="365.56"
                                x2="22.74"
                                y2="365.26"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="18.25"
                                cy="135.7"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="18.25" cy="135.7" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="5.8"
                                cy="162.62"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="5.56" cy="177.45" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="9.96"
                                cy="209.34"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="12.72"
                                cy="242.81"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="12.72"
                                cy="242.81"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="12.85"
                                cy="289.74"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle cx="8.55" cy="312.87" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="5.8"
                                cy="332.36"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="18.25"
                                cy="365.19"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <line
                                x1="83.6"
                                y1="148.71"
                                x2="61.68"
                                y2="108.9"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="61.68"
                                y1="108.9"
                                x2="37.83"
                                y2="108.9"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="37.83"
                                y1="108.9"
                                x2="20.4"
                                y2="102.18"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="15.75"
                                cy="100.39"
                                r="5.3"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="65.5"
                                y1="157.32"
                                x2="83.6"
                                y2="148.71"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="65.5"
                                y1="157.32"
                                x2="34.32"
                                y2="157.32"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="279.41"
                                x2="44.1"
                                y2="266.2"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="44.1"
                                y1="266.2"
                                x2="20.95"
                                y2="266.2"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="230.4"
                                x2="58.76"
                                y2="240.52"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="58.76"
                                y1="240.52"
                                x2="51.62"
                                y2="240.52"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="83.6"
                                y1="353.16"
                                x2="55.19"
                                y2="374.89"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="55.19"
                                y1="374.89"
                                x2="55.61"
                                y2="395.99"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <line
                                x1="55.61"
                                y1="395.99"
                                x2="24.07"
                                y2="407.45"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="29.92"
                                cy="157.32"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle
                                cx="47.92"
                                cy="240.52"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                            <circle cx="18.25" cy="266.2" r="4.4" style={{ fill: "#231f20" }} />
                            <circle
                                cx="16.81"
                                cy="407.38"
                                r="7.68"
                                style={{ fill: "none", stroke: "#231f20", strokeMiterlimit: 10 }}
                            />
                            <circle
                                cx="16.81"
                                cy="407.38"
                                r="4.4"
                                style={{ fill: "#231f20" }}
                            />
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    );
};
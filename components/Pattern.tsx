import { NextComponent } from "../types/main";

type PatternProps = {
    className?: string;
};

export const Pattern: NextComponent<PatternProps> = ({ className }: PatternProps): JSX.Element => {
    return (
        <>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 1262 1080"
                className={className}
                preserveAspectRatio="none"
                style={{
                    height: "100vh"
                }}
            >
                <defs>
                    <style>{`
                        .e {
                            fill: url(#d);
                        }
                    `}</style>
                    <linearGradient
                        id="d"
                        x1={0}
                        y1={540}
                        x2={1262}
                        y2={540}
                        gradientTransform="matrix(1, 0, 0, 1, 0, 0)"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset={0} stopColor="#3f5efb" />
                        <stop offset=".5" stopColor="#9e52b3" />
                        <stop offset={1} stopColor="#fc466b" />
                    </linearGradient>
                </defs>
                <g id="a" />
                <g id="b">
                    <g id="c">
                        <polyline
                            points="1262 1080 0 1080 1080 0 1262 0"
                            style={{ fill: "url(#d)" }}
                        />
                    </g>
                </g>
            </svg>
        </>
    );
};
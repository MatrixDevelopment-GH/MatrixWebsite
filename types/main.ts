import type { BaseContext } from "next/dist/shared/lib/utils";
import type { CSSProperties } from "react";
import type { NextComponentType } from "next";


export type GenericProps = {
    className?: string;
    style?: CSSProperties;
};

export type NextComponent<Props = {}> = NextComponentType<BaseContext, {}, Props>;
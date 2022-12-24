import type { BaseContext } from "next/dist/shared/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { NextComponentType } from "next";

export interface Feature {
    icon?: IconDefinition;
    title: string;
    description: string;
    color?: FeatureColor;
    iconURL?: string;
}

export type FeatureColor =
    | "orange"
    | "green"
    | "blue"
    | "purple"
    | "indigo"
    | "pink";

export interface GuildData {
    guild: any | null;
    members: any | null;
}

export interface GenericProps {
    className?: string;
    id?: string;
    style?: CSSProperties;
}

export type GenericPropsWithChildren = GenericProps & {
    children?: ReactNode;
};

export interface Illustrations {
    About: NextComponent<GenericProps>;
    Applications: NextComponent<GenericProps>;
    Announcements: NextComponent<GenericProps>;
    Hangout: NextComponent<GenericProps>;
    Header: NextComponent<GenericProps>;
    Programming: NextComponent<GenericProps>;
}

export type Month =
    | "January"
    | "February"
    | "March"
    | "April"
    | "May"
    | "June"
    | "July"
    | "August"
    | "September"
    | "October"
    | "November"
    | "December";
export type NextComponent<Props = {}> = NextComponentType<
    BaseContext,
    {},
    Props
>;
export type TailwindValues =
    | "0"
    | "0.5"
    | "1"
    | "1.5"
    | "2"
    | "2.5"
    | "3"
    | "3.5"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "14"
    | "16"
    | "20"
    | "24"
    | "28"
    | "32"
    | "36"
    | "40"
    | "44"
    | "48"
    | "52"
    | "56"
    | "60"
    | "64"
    | "72"
    | "80"
    | "96"
    | "1/2"
    | "1/3"
    | "2/3"
    | "1/4"
    | "2/4"
    | "3/4"
    | "1/5"
    | "2/5"
    | "3/5"
    | "4/5"
    | "1/6"
    | "2/6"
    | "3/6"
    | "4/6"
    | "5/6"
    | "min"
    | "max"
    | "full"
    | "auto"
    | "screen"
    | "fit";
export type TypeUnion<FirstType, SecondType> = FirstType & SecondType;

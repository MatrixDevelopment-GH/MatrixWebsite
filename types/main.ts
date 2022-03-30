import type { BaseContext } from "next/dist/shared/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import type { NextComponentType } from "next";

export type GenericProps = {
    className?: string;
    style?: CSSProperties;
};

export type GenericPropsWithChildren = GenericProps & {
    children?: ReactNode;
};

export type Illustrations = {
    Announcements: NextComponent<GenericProps>
    Hangout: NextComponent<GenericProps>;
    Header: NextComponent<GenericProps>;
    Programming: NextComponent<GenericProps>;
};

export type NextComponent<Props = {}> = NextComponentType<BaseContext, {}, Props>;

export type TypeUnion<FirstType, SecondType> = FirstType & SecondType;
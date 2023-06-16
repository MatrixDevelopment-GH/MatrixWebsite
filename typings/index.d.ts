import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { NextApiRequest, NextApiResponse } from "next";
import type { NextComponentType } from "next";
import type { BaseContext } from "next/dist/shared/lib/utils";
import type { CSSProperties, ReactNode } from "react";

import { applicationWebhooks } from "@matrix/lib/constants";

// #region Core
export type Props<P = {}> = P & {
	className?: string;
	id?: string;
	style?: CSSProperties;
};

export type PropsWithChildren<P = {}> = Props<
	P & {
		children?: ReactNode;
	}
>;

export type NextComponent<P = {}, IP = {}> = NextComponentType<
	BaseContext,
	IP,
	P
>;
// #endregion

// #region API
export interface GuildData {
	guild: any | null;
	members: any | null;
}

export interface RateLimiter<T extends NextApiResponse<Response<any>>> {
	check: (
		req: NextApiRequest,
		res: T,
		limit: number,
		token: string
	) => Promise<void>;
}

export interface RateLimitOptions {
	uniqueTokenPerInterval: number;
	interval: number;
}

export type Response<T = any> = {
	code: number;
	message: string;
	data?: T;
};

export interface SendErrorOptions {
	code: number;
	message: string;
}
// #endregion

// #region Other
export interface Feature {
	color?: "orange" | "green" | "blue" | "purple" | "indigo" | "pink";
	description: string;
	icon?: IconDefinition;
	iconURL?: string;
	title: string;
}

export interface FormAnswer {
	question: string;
	answer: string;
}

export type FormType = keyof typeof applicationWebhooks;

export interface Review {
	text: string;
	name: string;
	iconURL: string;
	role: string;
}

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
// #endregion

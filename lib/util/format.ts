import type { Month } from "../../types/main";

import { flags } from "../constants";

/**
 * Formates a date to a string.
 * @param {Date} date The current `Date` object.
 * @returns
 */
export const formatDate = (date: Date): string => {
    let month: Month;
    const day: number = date.getDate();
    const year: number = date.getFullYear();
    const hour: number =
        date.getHours() <= 12 ? date.getHours() : date.getHours() - 12;
    const minutes: string = date.getMinutes().toString().padStart(2, "0");
    const ampm: string = date.getHours() >= 12 ? "PM" : "AM";

    switch (date.getMonth()) {
        case 0:
            month = "January";
            break;
        case 1:
            month = "February";
            break;
        case 2:
            month = "March";
            break;
        case 3:
            month = "April";
            break;
        case 4:
            month = "May";
            break;
        case 5:
            month = "June";
            break;
        case 6:
            month = "July";
            break;
        case 7:
            month = "August";
            break;
        case 8:
            month = "September";
            break;
        case 9:
            month = "October";
            break;
        case 10:
            month = "November";
            break;
        case 11:
            month = "December";
            break;
        default:
            month = "January";
            break;
    }

    return `${month} ${day}, ${year} ${hour}:${minutes} ${ampm}`;
};

/**
 * Returns an array of string representations of the flag bits.
 * @param {number} bits The flag bits to parse.
 * @returns
 */
export function formatFlags(bits: number): string[] {
    return Object.keys(flags).reduce((a: string[], b: string): string[] => {
        if (bits & parseInt(b))
            a.push(flags[parseInt(b) as keyof typeof flags]);
        return a;
    }, new Array<string>());
}

/**
 * Formates a date to a short string.
 * @param {string} date The current `Date` object.
 * @returns
 */
export const formatShortDate = (date: Date): string => {
    const shortDayOfWeek: string = date.toLocaleString("en-US", {
        weekday: "short"
    });
    const shortMonth: string = date.toLocaleString("en-US", { month: "short" });
    const day: number = date.getDate();
    const dateSuffix: string = getDateSuffix(date);
    const hour: number =
        date.getHours() <= 12 ? date.getHours() : date.getHours() - 12;
    const minutes: string = date.getMinutes().toString().padStart(2, "0");
    const ampm: string = date.getHours() >= 12 ? "PM" : "AM";

    return `${shortDayOfWeek} ${shortMonth} ${day}${dateSuffix} · ${hour}:${minutes} ${ampm}`;
};

/**
 * Formates a date to a full string.
 * @param {string} date The current `Date` object.
 * @returns
 */
export const formatFullDate = (date: Date): string => {
    const dayOfWeek: string = date.toLocaleString("en-US", { weekday: "long" });
    const day: number = date.getDate();
    const year: number = date.getFullYear();
    const hour: number =
        date.getHours() <= 12 ? date.getHours() : date.getHours() - 12;
    const minutes: string = date.getMinutes().toString().padStart(2, "0");
    const ampm: string = date.getHours() >= 12 ? "PM" : "AM";
    let month: Month;

    switch (date.getMonth()) {
        case 0:
            month = "January";
            break;
        case 1:
            month = "February";
            break;
        case 2:
            month = "March";
            break;
        case 3:
            month = "April";
            break;
        case 4:
            month = "May";
            break;
        case 5:
            month = "June";
            break;
        case 6:
            month = "July";
            break;
        case 7:
            month = "August";
            break;
        case 8:
            month = "September";
            break;
        case 9:
            month = "October";
            break;
        case 10:
            month = "November";
            break;
        case 11:
            month = "December";
            break;
        default:
            month = "January";
            break;
    }

    return `${dayOfWeek}, ${month} ${day}, ${year} ${hour}:${minutes} ${ampm}`;
};

/**
 * Gets the suffix of a date.
 * @param {Date} date The current `Date` object.
 * @returns
 */
export const getDateSuffix = (date: Date): string => {
    const day: number = date.getDate();

    if (day >= 11 && day <= 13) {
        return "th";
    }

    switch (day % 10) {
        case 1:
            return "st";
        case 2:
            return "nd";
        case 3:
            return "rd";
        default:
            return "th";
    }
};

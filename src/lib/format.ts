import { flags } from "./constants";

/**
 * Utility class for formatting.
 */
export default class Format {
	/**
	 * Capitalises the first letter of a string.
	 * @param {string} text The string to capitalise.
	 * @returns
	 */
	public static capitalise(text: string): string {
		return text
			.split(" ")
			.map(
				(word: string): string =>
					word.charAt(0).toUpperCase() +
					word.substring(1).toLowerCase()
			)
			.join(" ");
	}

	/**
	 * Adds custom component className props to other component className props.
	 * @param {string} initial The initial class name.
	 * @param {string | undefined} added The added class name.
	 * @returns
	 */
	public static classname = (initial: string, added?: string): string =>
		`${added || ""} ${initial}`;

	/**
	 * Formates a date to a string.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static date = (date: Date): string => {
		const { day, month, year, hour, minutes, ampm } =
			this.dateComponents(date);
		return `${month} ${day}, ${year} ${hour}:${minutes} ${ampm}`;
	};

	/**
	 * Returns the date, date suffix, month, year, hour, minutes and am/pm.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static dateComponents(date: Date) {
		return {
			day: date.getDate(),
			dateSuffix: this.dateSuffix(date),
			dayOfWeek: date.toLocaleString("en-US", {
				weekday: "long",
			}),
			month: this.month(date),
			year: date.getFullYear(),
			hour:
				date.getHours() <= 12 ? date.getHours() : date.getHours() - 12,
			minutes: date.getMinutes().toString().padStart(2, "0"),
			ampm: date.getHours() >= 12 ? "PM" : "AM",
			shortDayOfWeek: date.toLocaleString("en-US", {
				weekday: "short",
			}),
			shortMonth: date.toLocaleString("en-US", {
				month: "short",
			}),
		};
	}

	/**
	 * Gets the suffix of a date.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static dateSuffix = (date: Date): string => {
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

	/**
	 * Returns an array of string representations of the flag bits.
	 * @param {number} bits The flag bits to parse.
	 * @returns
	 */
	public static flags(bits: number): string[] {
		return Object.keys(flags).reduce((a: string[], b: string): string[] => {
			if (bits & parseInt(b))
				a.push(flags[parseInt(b) as keyof typeof flags]);
			return a;
		}, new Array<string>());
	}

	/**
	 * Formates a date to a long string.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static longDate = (date: Date): string => {
		const { day, dayOfWeek, month, year, hour, minutes, ampm } =
			this.dateComponents(date);

		return `${dayOfWeek}, ${month} ${day}, ${year} ${hour}:${minutes} ${ampm}`;
	};

	/**
	 * Gets the current month as a string.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static month(date: Date): string {
		return [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December",
		][date.getMonth()];
	}

	/**
	 * Formates a date to a short string.
	 * @param {Date} date The current `Date` object.
	 * @returns
	 */
	public static shortDate = (date: Date): string => {
		const {
			day,
			dateSuffix,
			hour,
			minutes,
			ampm,
			shortDayOfWeek,
			shortMonth,
		} = this.dateComponents(date);

		return `${shortDayOfWeek} ${shortMonth} ${day}${dateSuffix} · ${hour}:${minutes} ${ampm}`;
	};
}

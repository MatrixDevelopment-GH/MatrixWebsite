/**
 * Capitalises the first letter of a string.
 * @param {string} text The string to capitalise.
 * @returns
 */
export function capitalise(text: string): string {
    return text
        .split(" ")
        .map(
            (word: string): string =>
                word.charAt(0).toUpperCase() + word.substring(1).toLowerCase()
        )
        .join(" ");
}

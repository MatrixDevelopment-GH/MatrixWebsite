import type { Month } from "../../types/main";

export const formatDate = (date: Date): string => {
    let month: Month;
    const day: number = date.getDate();
    const year: number = date.getFullYear();
    const hour: number = date.getHours() <= 12 ? date.getHours() : date.getHours() - 12;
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

export const formatFullDate = (date: Date): string => {
    const dayOfWeek: string = date.toLocaleString("en-US", { weekday: "long" });
    const day: number = date.getDate();
    const year: number = date.getFullYear();
    const hour: number = date.getHours() <= 12 ? date.getHours() : date.getHours() - 12;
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
}
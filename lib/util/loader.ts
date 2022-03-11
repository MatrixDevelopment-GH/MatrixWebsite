export default function load(): void {
    const content: HTMLElement | null = document.getElementById("content");
    const loadingScreen: HTMLElement | null = document.getElementById("loading-screen");
    const bar: HTMLElement | null = document.getElementById("loading-bar");
    const barContainer: HTMLElement | null = document.getElementById("loading-bar-container");

    if (bar) {
        bar.classList.remove("w-0");
        bar.classList.add("w-full");
    }

    if (content) {
        setTimeout((): void => {
            content.classList.add("fade-in");
            if (loadingScreen) loadingScreen.classList.toggle("fade-out");
            if (barContainer) barContainer.classList.toggle("fade-out");
        }, 2000);
    }
}
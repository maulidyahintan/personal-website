export const CV_FILE_PATH = "/cv/CV_Maulidyah_Intan.pdf";

export function downloadCV() {
    if (globalThis.window === undefined) {
        return;
    }

    const anchor = document.createElement("a");
    anchor.href = CV_FILE_PATH;
    anchor.download = "Maulidyah-Intan-CV.pdf";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
}

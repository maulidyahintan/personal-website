export const CV_FILE_PATH = "/cv/CV_Maulidyah_Intan_FE.pdf";

export function downloadCV() {
    if (globalThis.window === undefined) {
        return;
    }

    const anchor = document.createElement("a");
    anchor.href = CV_FILE_PATH;
    anchor.download = "CV_Maulidyah_Intan_FE.pdf";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
}

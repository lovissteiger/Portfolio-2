const siteCursor = document.querySelector(".site-cursor");

if (siteCursor) {
    window.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        siteCursor.style.left = `${event.clientX}px`;
        siteCursor.style.top = `${event.clientY}px`;
        siteCursor.classList.remove("is-hidden");
    });

    window.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "touch" && event.button === 0) siteCursor.classList.add("is-pressed");
    });
    window.addEventListener("pointerup", () => siteCursor.classList.remove("is-pressed"));
    window.addEventListener("blur", () => siteCursor.classList.remove("is-pressed"));
    document.documentElement.addEventListener("pointerleave", () => siteCursor.classList.add("is-hidden"));
    document.documentElement.addEventListener("pointerenter", () => siteCursor.classList.remove("is-hidden"));
}

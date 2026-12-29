const navigableElements = document.querySelectorAll("[data-destination]");

document.querySelectorAll('[data-destination*="info.html"]').forEach((link) => {
    link.textContent = "ABOUT ME";
    link.setAttribute("aria-label", "About Me");
});

const navigateToDestination = (element) => {
    const destination = element.dataset.destination;
    if (!destination) return;

    element.closest(".contact-menu")?.classList.add("is-dismissed");

    if (element.dataset.newTab === "true") {
        window.open(destination, "_blank", "noopener,noreferrer");
        return;
    }

    window.location.assign(destination);
};

document.querySelectorAll(".contact-menu").forEach((menu) => {
    menu.addEventListener("focusout", (event) => {
        if (!menu.contains(event.relatedTarget) && document.hasFocus() && !menu.matches(":hover")) {
            menu.classList.remove("is-dismissed");
        }
    });
});

document.addEventListener("pointermove", (event) => {
    document.querySelectorAll(".contact-menu.is-dismissed").forEach((menu) => {
        if (!menu.contains(event.target) && !menu.matches(":focus-within")) {
            menu.classList.remove("is-dismissed");
        }
    });
});

navigableElements.forEach((element) => {
    element.addEventListener("click", () => navigateToDestination(element));

    if (element.getAttribute("role") !== "link") return;
    element.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        navigateToDestination(element);
    });
});
